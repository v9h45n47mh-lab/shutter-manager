# Shared UI provenance

Shutter Manager 1.7.3 bundles unmodified HA UI Kit 1.5.2 from v9h45n47mh-lab/ha-ui-kit, pinned to commit fefbfd91e5a6e611efededee541342cc12c709e9. Original JS, CSS, manifest and MIT license live in frontend/family-ui/1.5.2/ and are verified by family-ui.lock.json. Prior fixed versions remain available for existing module URLs. No runtime CDN or main/latest request is used.

Shared navigation, program groups/rows, actions, fields, selection lists, weekday/season controls, buttons and native dialogs remain in use. UI_CSS owns common fonts, weights, colors, icon sizes, indentation, spacing and control geometry. No local shared-style overrides are added. Schedule uses the same actionRow component as Light Manager, including its typography, indentation and spacing. The left toolbar uses the shared add button; Wecker rows use the kit's statusBadge with media-alarm at its unchanged 16 px badge size. No separate icon path or HA icon dependency is introduced.

Wecker preview data is an optional, read-only backend view. Ownership, entity access, native program behavior and the Wecker scheduler remain outside the UI Kit. There are no skip, remove, edit or execute controls for external alarm rows. Existing native controls retain their behavior and permissions.

Independent UI-only ShadowRoots compare the actual program components, navigation, Settings text, fields, selection lists and dialogs across desktop/mobile and both themes. The alarm preview flow additionally checks the actual shared icon, chronological order, read-only controls, owner/admin roles, refresh, DE/EN and escaped source names. Upstream build, unit, browser, account-tile, gallery, program-row and music-player suites are required before release.

Configuration protocol 7 and the 2.0-second tilt-to-height delay are unchanged.

Schedule actions use iconButton({icon:'skip-once',label:'Skip'}) and the shared reschedule icon button. Default controls keep their geometry; compact controls retain a 40 px minimum touch height. No local shared-style overrides are used. The application validates future same-date times, persistence, stale requests and access rights.

Schedule uses the optional actionRow({inlineActions:true}) group so compact Skip and reschedule controls stay side by side at mobile widths. Native field fixtures include complete HA theme colors and color-scheme settings.

Skipped Schedule rows use actionRow({skipped:true}) for shared light-grey text; the card omits the redundant skip detail; iconButton({icon:'restore-schedule'}) restores the event with an accessible label. All state colors and symbols belong to the Kit.

Skip and restore controls match Light Manager: icon-only skip-once/restore-schedule buttons, accessible labels and aria-pressed state. The adjacent time-move icon stays disabled while the occurrence is skipped.

The failed-history dashboard view uses UI_CSS directly, the shared row heading and time/name history rows, without local typography, color, icon or spacing overrides.

The compact failed-history dashboard keeps the shared time/name history-row structure and UI_CSS unchanged. The original detailed Settings history retains its target and failure-reason fields. Native whole-section visibility is controlled by HA using the aggregate diagnostic sensor, outside the UI Kit.


## Manual card in 1.11.0

The separate card imports the same pinned, released 1.7.0 module. Navigation, rows, buttons, icons, ranges, numeric/time/select fields, multi-selection, dialogs, feedback and version information use upstream components and unchanged UI_CSS. Local CSS owns only the device grid, equal preset columns, the value/delete layout and the requested narrower planning/value dialogs. Axis label rows are the last child of their wrapper, using the Kit's existing border-free final-row rule instead of overriding shared CSS.

Preset setup matches alarm quick-time maintenance: one centered shared value button and one shared trash icon per row, followed by a shared plus/add button. Authorization, numeric validation, persisted card settings and scheduling are enforced by the application.

Native HA open/close services are used for direction icons where supported, avoiding an assumed device percentage convention. Plan summaries use the backend clock and HA timezone. Service acknowledgements are not recorded as confirmed positions.


## Manual card order and axes in 1.11.1

Selected covers render shared rows and `orderHandle` with a dedicated group. `bindUI` owns pointer, touch, keyboard, focus and drag feedback. The host updates a setup draft and persists only on Apply. No local ordering icons, typography, theme colors or spacing overrides are introduced.

The host selects shared buttons or rangeControl according to device type: blind height is always 0/100, blind tilt follows the chosen mode, and shutter height follows the chosen mode. Blind-only setup omits configurable shutter height values.


## Multiple manual instances in 1.11.2

All instances use the same unchanged pinned module and isolated ShadowRoot bindings. The visual editor uses shared field, button, add icon and feedback components for ID selection and fresh independent configurations. No shared presentation overrides are introduced. Dashboard-stored IDs, profile persistence and stale-reply guards are application responsibilities.


## Manual-card presentation in 1.11.3

The unchanged Kit 1.7.0 owns reverse range presentation and event conversion through rangeControl({reverse:true}). The host renders descending preset values and height endpoint text without changing target values. Shared row, pencil iconButton, toggle, field and dialog components provide card-local aliases and transport visibility. The Settings toolbar uses layout-only end alignment after the device grid. No shared font, color, spacing, icon or control overrides are introduced. Main-card navigation stays unchanged; the obsolete legacy element and picker entry are removed.


## Manual-card endpoints and Settings in 1.11.4

The unchanged 1.7.0 Settings-button class and shared settings icon provide the bottom-right gear. The host selects that existing presentation variant without overriding shared styles. Browser tests compare it directly with a separately rendered Kit navigation Settings button in both themes and all responsive widths. Height-specific Up/Down text is application content applied to existing Kit outputs and aria-valuetext after initialization and on range events; range geometry, reversed input conversion and numeric targets remain owned by the original component. Tilt stays numeric. Existing dashboard names delegate to the current main component without another picker entry.


## Ad-hoc tab in 1.12.0

The tab uses the existing media-play icon and shared navigation, selectField, iconButton, rangeControl, row and feedback components from the unchanged pinned 1.7.0 bundle. It reuses the actual manual-card renderer inside the main view without another card frame or local shared-style overrides. No new icon or Kit release is needed. The host retains the mounted child during polling to protect focus and selection; native/central authorization and commands remain application responsibilities.


## Native Ad-hoc picker in 1.12.1

The host retains the existing shared selectField DOM when device options are unchanged and updates the adjacent control/feedback slots. No programmatic selector focus is added after a selection. Shared markup, CSS, icons and range behavior remain unchanged; native-menu lifecycle and stable focus are covered by browser regression tests.
