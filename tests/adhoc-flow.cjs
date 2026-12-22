/* Actual main-tab controls and permission checks with production WS/storage. */
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const {serveFamilyUI,frontend}=require('./frontend.cjs');
(async()=>{
 const directory=fs.mkdtempSync(path.join(os.tmpdir(),'shutter-adhoc-')),store=path.join(directory,'store.json');
 let role='admin',denied=[];const commands=[];
 const call=message=>{const reply=JSON.parse(execFileSync('python3',[path.join(__dirname,'manual_host.py'),store,JSON.stringify({...message,fixture_role:role,fixture_denied:denied})],{encoding:'utf8',env:process.env}));commands.push(...reply.calls);return reply;};
 call({type:'rollladenplaner/get'});const seed=fs.readFileSync(store,'utf8');
 const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
 try{
  const page=await browser.newPage({viewport:{width:1100,height:1000}}),errors=[];page.setDefaultTimeout(15000);page.on('pageerror',error=>errors.push(error.message));
  await page.exposeFunction('backend',message=>{const reply=call(message);if(!reply.ok)throw new Error(reply.error);return reply.snapshot;});
  await page.route('http://adhoc.test/**',async route=>{
   if(await serveFamilyUI(route))return;
   if(new URL(route.request().url()).pathname.endsWith('/card.js'))return route.fulfill({contentType:'application/javascript',body:fs.readFileSync(path.join(frontend,'shutter-manager-card.js'))});
   return route.fulfill({contentType:'text/html',body:'<html lang="de"><meta charset="utf-8"><style>body{margin:8px;--primary-color:#81d2eb;--primary-text-color:#212121;--secondary-text-color:#727272;--text-primary-color:#18333e;--card-background-color:#fff;--ha-card-background:#fff;--divider-color:#ddd;--ha-font-family-body:Arial,sans-serif}shutter-manager-card{display:block;max-width:1000px;margin:auto}</style><script type="module" src="/card.js"></script><shutter-manager-card></shutter-manager-card></html>'});
  });
  const host=page.locator('shutter-manager-card'),child=host.locator('shutter-manual-card'),results=path.resolve(__dirname,'../.ci/ui-kit-results');fs.mkdirSync(results,{recursive:true});
  async function open(language='de'){
   await page.goto('http://adhoc.test');await page.waitForFunction(()=>customElements.get('shutter-manager-card'));
   await page.evaluate(({role,language})=>{window.host=document.querySelector('shutter-manager-card');host.setConfig({type:'custom:shutter-manager-card'});host.hass={user:{id:'adhoc',is_admin:role==='admin'},locale:{language},states:{},callWS:message=>window.backend(message)};host.setLanguage(language);clearInterval(host.timer);},{role,language});
   await host.locator('[data-action="tab"][data-tab="5"]').waitFor();await host.locator('[data-action="tab"][data-tab="5"]').click();
   await page.waitForFunction(()=>host.shadowRoot.querySelector('shutter-manual-card')?.loaded);await child.evaluate(card=>clearInterval(card.timer));
  }
  async function theme(appearance){await page.evaluate(appearance=>{const dark=appearance==='dark';for(const [key,value]of Object.entries({'--primary-color':dark?'#90caf9':'#81d2eb','--primary-text-color':dark?'#eee':'#212121','--secondary-text-color':dark?'#aaa':'#727272','--text-primary-color':dark?'#102030':'#18333e','--card-background-color':dark?'#202124':'#fff','--ha-card-background':dark?'#202124':'#fff','--secondary-background-color':dark?'#303134':'#f5f5f5','--divider-color':dark?'#444':'#ddd'}))document.body.style.setProperty(key,value);document.body.style.background=dark?'#121212':'#f5f7fa';document.documentElement.style.colorScheme=appearance;},appearance);}
  const select=async id=>{
   const field=child.locator('#manual-adhoc-device'),before=await field.elementHandle();await field.focus();await field.selectOption(id);
   assert.deepEqual(await before.evaluate(element=>({connected:element.isConnected,same:element.getRootNode().getElementById?.('manual-adhoc-device')===element,focused:element.getRootNode().activeElement===element,value:element.value})),{connected:true,same:true,focused:true,value:id},'choosing a device keeps the original selector and focus without reopening a replacement');
  };
  const waitValue=(id,axis,value)=>page.waitForFunction(({id,axis,value})=>host.shadowRoot.querySelector('shutter-manual-card').data.available.find(device=>device.id===id)[axis]===value,{id,axis,value});
  for(const appearance of ['light','dark'])for(const width of [320,390,1100]){
   role='operator';denied=[];fs.writeFileSync(store,seed);commands.length=0;await page.setViewportSize({width,height:1000});await open();await theme(appearance);
   assert.equal(await host.getByRole('button',{name:'Ad-hoc-Fahrten',exact:true}).locator('[data-icon="media-play"]').count(),1);
   assert.deepEqual(await child.locator('#manual-adhoc-device option').evaluateAll(options=>options.map(option=>option.value)),['w','bad','max']);
   assert.equal(await child.locator('[data-manual-device]').count(),1);assert.equal(await child.locator('[data-action="plan"],.manual-card-tools,ha-card').count(),0);
   const picker=await child.locator('#manual-adhoc-device').elementHandle(),beforePicker=commands.length;
   await child.locator('#manual-adhoc-device').click();await page.keyboard.press('End');await page.keyboard.press('Enter');
   await page.waitForFunction(()=>host.shadowRoot.querySelector('shutter-manual-card').selectedId==='max');
   assert.equal(await picker.evaluate(element=>element.isConnected),true,'committing a native picker choice retains its original element');
   await page.waitForFunction(()=>!CSS.supports('selector(:open)')||!host.shadowRoot.querySelector('shutter-manual-card').shadowRoot.getElementById('manual-adhoc-device').matches(':open'));
   assert.equal(await picker.evaluate(element=>CSS.supports('selector(:open)')&&element.matches(':open')),false,'the native picker closes after selection');
   assert.equal(commands.length,beforePicker,'choosing a device sends no motor command');
   await select('bad');const selectedField=await child.locator('#manual-adhoc-device').elementHandle();await child.getByRole('button',{name:'Runter · Rollladen Bad',exact:true}).click();await waitValue('bad','position',0);assert.equal(commands.at(-1).service,'close_cover');assert.equal(await selectedField.evaluate(element=>element.isConnected),true,'command replies retain the selector too');
   await child.getByRole('button',{name:'Stopp · Rollladen Bad',exact:true}).click();assert.equal(commands.at(-1).service,'stop_cover');
   await child.getByRole('button',{name:'Hoch · Rollladen Bad',exact:true}).click();await waitValue('bad','position',100);assert.equal(commands.at(-1).service,'open_cover');
   await child.locator('#height-bad').evaluate(input=>{input.value='45';input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));});await waitValue('bad','position',55);assert.equal(commands.at(-1).data.position,55);
   const stable=await page.evaluate(async()=>{const child=host.shadowRoot.querySelector('shutter-manual-card'),range=child.shadowRoot.getElementById('height-bad');range.focus();range.value='40';range.dispatchEvent(new Event('input',{bubbles:true}));await host.refresh();return {identity:host.shadowRoot.querySelector('shutter-manual-card')===child,value:range.value,focus:child.shadowRoot.activeElement===range,selected:child.selectedId};});assert.deepEqual(stable,{identity:true,value:'40',focus:true,selected:'bad'});
   await host.getByRole('button',{name:'Programme',exact:true}).click();await host.getByRole('button',{name:'Ad-hoc-Fahrten',exact:true}).click();await page.waitForFunction(()=>host.shadowRoot.querySelector('shutter-manual-card')?.loaded);await child.evaluate(card=>clearInterval(card.timer));assert.equal(await child.locator('#manual-adhoc-device').inputValue(),'bad');
   await select('w');assert.deepEqual(await child.locator('#height-w-control .manual-values button').allTextContents(),['Oben','Unten']);assert.equal(await child.locator('#height-w-control input').count(),0);
   await child.locator('#height-w-control').getByRole('button',{name:'Oben',exact:true}).click();await waitValue('w','position',100);
   await child.locator('#tilt-w').evaluate(input=>{input.value='25';input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));});await waitValue('w','tilt',75);assert.equal(commands.at(-1).data.tilt_position,75);
   assert.equal(await child.locator('#height-w-control output').innerText(),'Oben');assert.equal(await child.locator('#tilt-w-control output').innerText(),'75 %');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
   const stored=JSON.parse(fs.readFileSync(store));assert.deepEqual(stored.config.programs,[]);assert.ok(!stored.manual_cards?.__shutter_manager_adhoc__);
   assert.equal(await child.evaluate(async card=>card.shadowRoot.querySelector('[data-ui-kit]').textContent===(await import('/family-ui/1.7.0/family-ui.js')).UI_CSS),true);
   await page.screenshot({path:path.join(results,`adhoc-${appearance}-${width}.png`),fullPage:true});
  }
  role='reader';fs.writeFileSync(store,seed);await open();assert.equal(await child.locator('button[data-action="up"]').isDisabled(),true);assert.equal(await child.locator('#tilt-w').isDisabled(),true);
  const before=commands.length;assert.equal(call({type:'rollladenplaner/manual/action',card_id:'__shutter_manager_adhoc__',action:'position',target:'w',position:0}).ok,false);assert.equal(commands.length,before);
  role='operator';denied=['cover.bad'];fs.writeFileSync(store,seed);await open();assert.equal(await child.locator('#manual-adhoc-device option[value="bad"]').count(),0);assert.equal(call({type:'rollladenplaner/manual/action',card_id:'__shutter_manager_adhoc__',action:'down',target:'bad'}).ok,false);
  role='admin';denied=[];fs.writeFileSync(store,seed);await open('en');assert.equal(await host.getByRole('button',{name:'Ad-hoc movements',exact:true}).count(),1);assert.equal(await child.locator('label[for="manual-adhoc-device"] > span').innerText(),'Shutter / blind');assert.equal(await child.getByRole('combobox').count(),1);assert.equal(await child.getByRole('button',{name:'Up · Jalousie Essen',exact:true}).count(),1);
  assert.deepEqual(errors,[]);console.log('PASS: main Ad-hoc tab, shared play icon, device selection, native Up/Stop/Down, height and tilt, selection/focus across polling and tab changes, permissions, no stored program/profile, English and 320/390/1100px light/dark.');
 }finally{await browser.close();fs.rmSync(directory,{recursive:true,force:true});}
})().catch(error=>{console.error(error);process.exitCode=1;});
