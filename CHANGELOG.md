# Changelog

## 1.12.2

- Show Up/Oben at 100% and Down/Unten at 0% for height in Current status. Intermediate heights and all tilt values remain percentages; missing or invalid heights display —.
- Updated both embedded guides and added browser coverage for German/English endpoint, intermediate and unknown values across desktop/mobile and light/dark layouts.

## 1.12.1

- Fixed the Ad-hoc device picker reopening after a selection. The original native selector now stays mounted while only the selected device controls and feedback are updated; selection changes no longer recreate and programmatically refocus the selector.
- Kept the selector stable across command replies and refreshes when its options are unchanged. Re-selecting the same device does not redraw it. Existing shared UI Kit presentation, motor commands, contact checks, permissions and standalone card settings are unchanged.
- Added browser regressions for committing a real native picker selection, its closed state afterward, selector identity/focus during repeated device changes and command replies, and no movement caused by choosing a device. These run alongside the existing desktop/mobile, light/dark, English and permission checks. Updated both guides.

## 1.12.0

- Added an Ad-hoc movements tab to the main Shutter Manager card using the existing shared UI Kit play/start icon. Select an individually configured shutter or blind and use the shared Up, Stop and Down controls, shutter height slider, or blind height endpoints and tilt slider. Height uses Up=100 and Down=0; tilt always retains percentage labels.
- Reused the production manual-card rendering and motor pipeline. The tab derives its device choices from globally configured covers filtered by native HA read access; it requires existing control/manage and native control permissions for commands. Its built-in read-only context creates no saved card profile or program. Standalone manual-card configurations remain independent.
- Preserved device selection and focused slider input across main-card polling and tab changes. The manual module loads on demand, with both current and legacy resource routes supported. Updated both guides and permission documentation.
- Added backend and real-card browser regressions for device selection, native directions/Stop, height/tilt, read-only and denied-device users, profile isolation, contact interlocks, polling/focus, English and responsive light/dark views. Existing time programs, planned one-time actions and the two-second tilt-to-height sequence retain their behavior. The original pinned UI Kit 1.7.0 bundle is unchanged.

## 1.11.5

- Fixed direct manual-card commands being rejected by a known-open contact when no eligible opening program applies to that cover. Immediate direction, height and tilt commands now respect the opening program's enabled state, enabled target ride, weekday, time window, season and pause state.
- Kept the existing contact behavior for recurring time programs, sensor/shading programs and scheduled one-time movements. An opening hold already triggered during a valid program retains priority until confirmed closure, including after a restart or after the validity period ends. Unavailable-contact handling, device permissions and the two-second tilt-to-height sequence are unchanged.
- Preserved the direct-command marker through the movement engine and restart so ongoing manual goals use the same eligibility check as the initial request. If opening validity starts during a manual movement, the normal contact interlock takes effect again before subsequent motor commands.
- Added production regressions for direct native/position/tilt commands, missing or ineligible programs, paused and disabled rides, unrelated targets, retained holds, restart, validity changes during tilt delay and unchanged deferred/skipped time programs. Added real-card browser coverage with open contacts and missing, disabled, out-of-season and valid opening programs on desktop/mobile in both themes. Updated both guides.

## 1.11.4

- Corrected manual-card height endpoints to Oben/Up at 100 and Unten/Down at 0. Preset buttons, current values, live slider output and accessible value text use these labels; intermediate height values and all tilt values remain percentages. The same rules apply to one-time planning and survive dialog mode changes and Kit initialization.
- Applied the existing UI Kit Settings-button presentation to the bottom-right gear, including the shared icon, neutral color, icon dimensions and responsive padding. No local shared-style overrides or Kit bundle changes were introduced.
- Restored rollladenplaner-card as a compatibility alias of the current main card, fixing existing Beschattungsmanager dashboards that reported Custom element doesn't exist after 1.11.3. The picker still offers only the current main and manual cards; existing dashboard YAML and stored configurations continue working.
- Added UI Kit Settings parity, height/tilt endpoint and live-planning browser checks at 320/390/1100 pixels in light/dark themes. The full production save-flow suite now also exercises the old dashboard type through its alias. Permissions, numeric targets, per-card settings, scheduling and the two-second tilt-to-height sequence are unchanged.

## 1.11.3

- Manual-card presets and sliders now run from 100 on the left to 0 on the right. Height endpoint buttons read Unten/Down (100) and Oben/Up (0), including one-time planning; tilt remains numeric. Stored presets and submitted target values are unchanged.
- Added per-card cover display names, edited with the pencil beside each selected cover. Empty names restore the Shutter Manager name. Names survive restarts, remain independent between card IDs and are filtered by native read permissions; global names are unchanged.
- Moved the manual card's admin-only Settings gear to the bottom right and added a per-card switch for the Up/Stop/Down row. Removed bottom success notices while retaining actionable errors and planning details. The main program card keeps its existing navigation.
- Removed the legacy rollladenplaner-card element and picker entry. Existing dashboards using that type must switch to custom:shutter-manager-card; the integration domain and resource compatibility routes remain intact.
- Preserved admin-only setup, central/native control permissions, independent card profiles, scheduling and the two-second tilt-to-height handoff. Added backend and responsive light/dark browser regressions and updated both guides.

## 1.11.2

- New manual cards added through the dashboard card picker now receive unique persistent IDs, allowing independent device selections, order, control modes, columns and presets on the same or different dashboards.
- Added New configuration to the HA-admin-only visual card editor for detaching copied cards into a fresh independent configuration. Existing configurations, explicit shared IDs and the legacy default profile are retained.
- Isolated late read/write replies when an existing element switches configuration IDs, preventing old-profile data from populating the new card. Added production storage, cross-card selection authorization and simultaneous multi-card browser regressions across desktop/mobile and light/dark themes. Updated both guides and packaged a two-card YAML example.

## 1.11.1

- Added drag-and-drop ordering for selected covers in the manual card Settings using the unchanged HA UI Kit 1.7.0 order handle. Mouse, touch, keyboard movement and cancellation are supported. Apply saves the card order; Cancel discards it. Adding or removing covers preserves the relative order of the retained selection.
- Blinds now always use fixed 0% and 100% height buttons in both control modes. Only tilt uses configurable presets or a slider. Shutters retain configurable height presets and the height slider. The same policy applies to one-time planning; blind-only Settings hide shutter height presets.
- Kept server-enforced HA-admin-only Settings, central/native device permissions, shared styling, timer persistence, recurring programs and the two-second tilt-to-height handoff. Added component, persistence and desktop/mobile light/dark browser regressions and refreshed both embedded guides.

## 1.11.0

- Added the separate `custom:shutter-manual-card` with any number of selected covers, responsive columns, no heading, shared up/stop/down icons and a top-right planning icon per device.
- Added server-stored, HA-admin-only setup for fixed positions or sliders. Percentage presets follow the alarm quick-time layout: individual editable entries with a trash icon and an add-value action, limited to four distinct integer values per axis. Fixed-position buttons occupy equal-width columns without height/tilt separator lines.
- Added immediate position/tilt commands and production-engine one-time actions using either a 1–1440-minute timer or a future clock on the current HA-local day. Timers may cross midnight. Scheduled actions appear in the existing timetable, survive restarts and create no saved program. The existing one-open-action-per-cover limit is retained.
- Reused the existing central view/control/manage grants and native HA device permissions, with admin-only card setup enforced separately on the server. Contacts, opening priority, shading, confirmed-result history and the 2.0-second tilt-to-height sequence remain effective. Failed movement/stop requests report errors; Stop prevents current goals from restarting and preserves future timers.
- Used the unmodified current released HA UI Kit 1.7.0 for all shared components, icons, typography and colors. Added production-endpoint, persistence, native-permission and desktop/mobile light/dark browser regression checks; refreshed both in-card guides and setup documentation.

## 1.10.0

Programs can be reordered within their group by holding and dragging the shared HA UI Kit 1.7.0 handle. Mouse, touch and keyboard are supported; Escape cancels. Up/down sorting arrows were removed. Vacation-paused actions remain grey and have no action buttons. Existing permissions and stored data are preserved. Updated both guides.

## 1.9.2

Vacation-paused timetable actions use the shared grey UI Kit state matching Light Manager. Action buttons are hidden during the pause, including for one-time and skipped entries. The vacation reason remains visible and permitted actions return after the pause ends. Execution, contact protection and permissions are unchanged. Updated both guides.

## 1.9.1

Help and setup instructions identify Family Administration → Vacation mode as the central control. The timetable still identifies vacation-paused actions. Per-program vacation settings, movements, sensor/contact priorities and permissions are unchanged.

## 1.9.0

Vacation mode is controlled centrally in Family Access settings; local application switches were removed while per-program vacation-pause options remain. An existing active mode and household vacation periods are imported once. Explicit central changes take precedence; temporarily unavailable clients retain the last confirmed state.

Update Family Access Manager to 1.2.0 before the participating applications, then restart HA and reload the browser. The central toggle saves immediately and requires an actual HA administrator/owner. The central set_vacation service and forwarding legacy services retain the original user context. Application management grants, old WebSocket writes and configuration imports cannot override the global vacation mode.

## 1.8.0

Centralized view, control and management grants in Family Access application roles, preserving native device checks and imported grants. Role grants combine across assigned roles. Dashboard visibility and navigation remain independent; no role creates HA administrator privileges.

Install Family Access Manager 1.1.0 or newer first. Before central access is configured, legacy grants remain in effect. After configuration, unavailable or incompatible providers fail closed for ordinary users; actual HA administrators retain recovery access. Local device, person and music-account mappings remain intact.

## 1.7.3

- Added an enabled diagnostic sensor, `sensor.shutter_manager_failed_movements_today`, for the number of recorded failed attempts today across currently configured covers. It uses the existing persisted daily history and HA-local date, updates without an open dashboard and resets at local midnight.
- Added a native section-visibility YAML example to show the complete status-dashboard section, including its heading, only when the failure count is above zero.
- Reduced the separate failed-history card to just the time and cover name. Detailed targets and reasons remain in Settings → Today's history; shared UI Kit styling and card read permissions are retained.
- Kept the original status entity and permission-aware history endpoint unchanged. The new entity exports only the aggregate count without cover names, targets or failure details. Updated the German/English guide and setup instructions.

## 1.7.2

- Added a read-only `view: failed-history` mode to the existing dashboard card, listing only failed movements from today's history with their time, cover, targets and recorded reason.
- Kept the existing permission-aware history endpoint and HA-local date rollover. The view refreshes automatically, shows loading/connection/empty states, and exposes no editing or movement controls.
- Added a ready-to-paste status-dashboard YAML example and updated the German/English in-card guide and HOWTO. Presentation uses the unmodified bundled HA UI Kit 1.5.2.

## 1.7.1

- Matched Light Manager with icon-only Skip/restore controls and a disabled time-move icon for skipped occurrences.
- Rendered skipped Schedule rows with the shared light-grey state and removed visible redundant skip text.
- Replaced the restore text/clock with a distinct icon-only undo action, retaining accessible labels, permissions and keyboard behavior.
- Updated to HA UI Kit 1.5.2 with the canonical undo icon and optional skipped action-row state; recurring and one-execution scheduling behavior is retained.

## 1.7.0

- Replaced the full-label schedule skip action with a narrower Skip button using the shared skip-once icon.
- Added one-execution time changes for future native and one-time movements, restricted to a valid future clock on the same occurrence date.
- Persisted date-bound exceptions without changing saved programs or recurring times, suppressing execution at the original time and preserving contact/shading precedence, skips and permissions.
- Added HA UI Kit 1.5.1 with canonical skip-once/reschedule icons and optional compact buttons; alarm movements remain read-only.
- Added server, persistence, DST, browser, keyboard, error/retry, role and desktop/mobile light/dark coverage, and refreshed German/English Help. The 2.0-second tilt-to-height delay is retained.

## 1.6.1

- Matched Schedule to Light Manager using unmodified shared UI Kit action rows and a left-aligned one-time movement button.
- Prefixed each time with its short weekday in the Home Assistant timezone and removed the redundant 24-hour heading.
- Retained chronological 24-hour previews, pending movements, native controls and permissions, read-only alarm markers and the 2.0-second tilt-to-height delay.
- Updated German/English Help and added weekday, timezone and desktop/mobile light/dark layout coverage.

## 1.6.0

- Added optional, read-only Wecker cover movements to the chronological schedule, marked only by the shared alarm icon.
- Extended Schedule to the next 24 elapsed hours across midnight, without weekday/date headings; preserved outstanding native movements and permission-checked skips for concrete future executions.
- Reused Wecker's real calendar, day-type, enabled-state and completed-run preview with alarm-owner and cover-read permission checks.
- Kept alarm configuration and execution in Wecker; alarm movements cannot be skipped, removed or edited from Shutter Manager and create no stored program or duplicate command.
- Isolated unavailable or incompatible previews from native schedules and rechecked current cover selection after asynchronous queries.
- Updated the unmodified local HA UI Kit to 1.4.1 and refreshed German/English Help.
- Added backend, real-provider interoperability and desktop/mobile light/dark browser coverage. The 2.0-second tilt-to-height delay is unchanged.

## 1.5.4

- Increased the delay between a successful blind tilt service call and the height command from 1.5 to 2.0 seconds.
- Kept the dedicated timer, contact checks, cancellation behavior and 150-second target-confirmation timeout.
- Updated German/English Help and timing boundary tests, including suppression before 2.0 seconds and timer cancellation/replacement.

## 1.5.3

- Updated the pinned, unmodified local HA UI Kit to 1.2.2.
- Applied the central alignment fix so program names, metadata and actions share the same 28 px indent, while general icon buttons retain their spacing.
- Retained the shared navigation, program groups/rows, fields, selection lists, date/weekday controls, buttons and native dialogs without local shared-style overrides.
- Kept existing functions, permissions, configuration protocol 7 and the 1.5-second tilt-to-height delay.
- Updated both guides and added an explicit production-card text-alignment assertion to the isolated desktop/mobile and light/dark comparison.

## 1.5.2

- Removed the local Light Manager compatibility profile and duplicate CSS for shared typography, indentation, spacing and controls.
- Used HA UI Kit 1.2.1 program groups, program rows and action rows with the original shared styling, including the responsive mobile layout.
- Adopted shared navigation, input/select fields, selection lists, weekday/season controls, buttons and native dialogs; compact switches use the native iconOnly option.
- Kept program behavior, permissions, vacation controls in Settings and the 1.5-second tilt-to-height delay.
- Updated both guides and added isolated UI Kit parity checks for desktop/mobile, light/dark themes and collapsed/expanded programs.

## 1.5.1

- Updated the pinned local HA UI Kit to 1.2.0 and adopted its program-group, program-row and action-row components.
- Removed the Vacation button and view filter from Programs. Vacation mode remains available in Settings. Program ordering now consistently includes the complete group.
- Matched program typography and compact row spacing to Light Manager, including 14 px names, group headings, metadata indentation and expanded action text on desktop and mobile.
- Updated the German/English guides and added a read-only comparison against the real Light Manager card in both themes.

## 1.5.1

- Adopted pinned, locally bundled HA UI Kit 1.1.0 components and styles for navigation, Settings, icons, switches, filters, dialogs and version information.
- Replaced custom program-add and ordering markup with the shared program controls. Sorting arrows use the HA accent color.
- Added native modal dialogs with contained keyboard navigation and focus return, and served all UI modules through both supported card aliases.
- Updated both guides, release integrity checks and desktop/mobile theme regressions while retaining existing automation and authorization behavior.

## 1.4.0

- Increased the delay between a successful blind tilt service call and the height command from one second to 1.5 seconds. Both the timer and earliest height-command time use the same delay.
- Updated the German/English guides and timing regressions, including the fractional-second boundary, delayed tilt completion, contact checks, timer cancellation and movement timeout.

## 1.3.9

- Reissued version 1.3.8 with synchronized integration, card and resource versions.
- No functional, layout, configuration or installation changes.

## 1.3.8

- Matched Light Manager 1.1.6 Settings spacing with compact collapsible sections, headings and cover/sensor/status entries, plus matching footer and narrow-screen history spacing.
- Matched the Vacation filter button padding and colors to Light Manager. Selected filters use a solid accent background with contrasting text.
- Updated both guides and desktop/mobile regression coverage.

## 1.3.7

- Removed the vacation-pause hint from individual program summaries in German and English. The Vacation filter remains the way to display programs configured to run during vacation.
- Updated both guides and browser regression coverage.

## 1.3.6

- Added a Vacation filter aligned left opposite + Program. It shows programs without a vacation pause, updates visible group counts, retains its state across refreshes/tab changes, and never changes vacation mode or program settings. Filtered desktop sorting respects the visible program order.
- Reduced program padding, the gap before the first expanded action, and spacing between action rows and their details.
- Hid program sorting arrows and Copy program in the mobile layout up to 600 px. Kept the enable switch and Edit beside the program name, with schedule details directly below. Desktop sorting and copying remain available.
- Updated both guides and browser regressions for compact expanded programs and responsive control visibility.

## 1.3.5

- Removed action counts and program-type labels from individual program summaries in Programs, reducing the space used by the overview.
- Retained weekdays, time windows, shading thresholds and vacation pause in the compact summaries. Group headings and program counts remain available.
- Updated the German/English guides and program-overview browser regressions.

## 1.3.4

- Changed Current status and Today's history to the same clickable chevron headings used by the other collapsible Settings sections, removing the separate Show/Hide buttons. Saved fold states and keyboard controls are retained.
- Added a pencil beside every selected sensor for editing its local display name directly in Sensors. Renaming affects only the selected sensor; clearing the name restores its Home Assistant label.
- Removed the separate Sensor display names section while retaining existing aliases, configuration backups and administrator permissions.
- Updated both guides and desktop/mobile browser regression coverage.

## 1.3.3

- Reduced the delay between a successful blind tilt service call and the height command from three seconds to one second.
- Added a dedicated handoff timer so the one-second delay is independent of the regular five-second evaluation interval. Contact blocking and the current goal are rechecked before height is commanded.
- Cancelled pending handoff timers when a movement stops, its goal changes, or the integration unloads; stale callbacks cannot restart those movements.
- Updated the German and English guides and regression tests for timing, slow service calls, contact blocking, cancellation, service failures and height-only movements.

## 1.3.2

- Removed the Recent movement commands block from Current status. Current status now contains only device names and position/tilt.
- Kept the separate, independently collapsible Today's history with chronological commands, targets, and completion/failure results.
- Updated the German/English guides and desktop/mobile regression coverage.
- Removed unrelated legacy Light Manager tests and its icon-generation script from this repository, fixing the failing GitHub test discovery.
- Added opt-in publication for explicitly marked release commits, gated on tests, HACS and Hassfest, with release archives built from the checked commit.

## 1.3.1

- Display full illuminance readings in lx with dotted thousands separators and no decimal places; convert klx before formatting without changing sensor values or program thresholds.
- Replace Schedule and Sensor programs tab text with clock and sensor icons directly beside Programs. Keep Help and Settings on the right, with German/English tooltips, accessible labels and active-tab feedback.
- Move recent movement commands inside Current status. Show device names with position/tilt on the right and remove Open/Closed and the duplicate position line.
- Add a separate, independently collapsible Today's history section with chronological command targets, completion results and detected failures. Persist all results for the HA local day across reloads and restarts instead of relying on the bounded diagnostic log.
- Preserve available legacy results, enforce entity read permissions, and update both in-card guides, documentation, release checks and protocol compatibility.

## 1.3.0

- Moved shading thresholds and delays from cover sensor rules into overarching shading programs. Cover settings now contain sensor assignments and contacts only.
- Added shared cover selection, independent sensor evaluation per cover, activation/release delays, daily windows including overnight periods, and explicit end actions: fixed return position, current schedule, pre-shading position, or keep position.
- Preserved activation AND and release OR semantics when brightness and temperature are combined. Missing readings reset timers without inventing a release.
- Migrated legacy parameters, actions, calendar restrictions, pending work, and runtime state. Programs using different condition sets or end actions are split; unused parameter rules become disabled programs. The original configuration and runtime are retained as a migration backup.
- Prevented overlapping shading programs from controlling the same device, while allowing disjoint daily windows. Preserved contact protection, opening priority, daily pauses, one-time movements, sensor selection, and the Light Manager-style settings layout.
- Updated the German/English program editor and in-card guide, installation instructions, and save protocol checks. Older or missing protocols cannot overwrite program conditions.
- Added migration, program-condition, timer/restart, return-action, overnight-window, permission, and desktop/mobile browser tests. Release packaging now also runs browser checks and retains source file timestamps.

## 1.2.12

- Added the missing central “Select sensors” button and searchable sensor selection dialog in Settings. Selection persists across restarts and backups.
- Matched the Light Manager Settings layout: inline language picker, compact vacation row, collapsible cover and sensor rows with selection buttons on the right, and Show/Hide actions for status and recent commands.
- Centrally selected sensors are available in cover-rule editors, including sensors without recognized metadata. Sensors used by rules or contacts are protected from removal.
- Sensor registration and display-name changes preserve automation runtime and do not issue motor commands. Sensor visibility respects entity read permissions.
- Updated both in-card guides and advanced the configuration protocol to reject saves from incompatible older cards or backends.

## 1.2.11

- Reissued the complete standalone Shutter Manager repository package, including GitHub workflows, documentation, and tests.
- The package contains only the `rollladenplaner` integration and retains actual source modification timestamps.
- Synchronized all current version identifiers and resource URLs to 1.2.11.
- Documented removal of unrelated integration folders from an existing repository before publishing a new release.

## 1.2.10

- Preserve actual source-file modification times in release ZIP archives.
- Prepared a complete repository package for a fresh upload, including GitHub workflows, documentation, and tests.
- Synchronized the integration manifest, backend version, card version, guide headings, and resource URLs to 1.2.10.
- Included the Settings layout improvements and expanded sensor selection from 1.2.9.

## 1.2.9

- Aligned Settings with Light Manager: inline language picker, compact vacation row, cover selection in the section heading, and tighter spacing.
- Added a “Show all sensors” option to sensor-rule editing so sensors with missing or nonstandard metadata can be selected. Improved unit matching for sensor suggestions.
- Updated the German and English in-card guides.

## 1.2.8

- Made all four Settings sections collapsible: shutters and blinds, current status, recent movement commands, and sensor display names. Each section remembers its expanded state in the browser.


## 1.2.7

- Make program group headings larger and individual program names smaller on desktop and mobile.

## 1.2.6

- Make the current cover status in Settings collapsible.
- For blinds with a tilt target, send tilt first, wait three seconds after the service call succeeds, then set the cover position.
- Updated the German and English in-card guides.


## 1.2.5

- Added current cover state, position, and blind tilt readings to Settings.
- Added a recent movement history with successful and detected failed commands, filtered by entity read permissions.
- Updated the German and English in-card guides.


## 1.2.4

- Updated the in-card German and English guides to document one-time movements, including device support, tilt availability, expiry, and execution behavior.


## 1.2.3

- Added the one-time movement fields to the WebSocket action schema so scheduled actions can be submitted successfully.


## 1.2.2

- One-time movement form entries are preserved across card updates.
- Tilt controls are hidden for shutters and remain available only for blinds.


## 1.2.1

- The Time Program tab supports one-time movements for an individual shutter or blind on the current day. Successful movements disappear from the list and do not create a saved program.
- One-time movements remain visible while blocked or after an error; expired movements are discarded the following day.


## 1.2.0

- Sensor-program entries use a compact, schedule-like layout.
- One-time skip controls use the text “Auslassen” / “Skip” without an extra icon.
- Time programs show today’s calculated time before the solar trigger and time window, including an inactive program preview.
- A time action that becomes due during an opening return stays queued and runs after the return movement; the selected return target remains fixed during that movement.

## 1.1.0

- Opening-program return priority is now active temperature/brightness shading, an actually pending time action that became due while the contact was open, then the position and tilt recorded immediately before opening. Previously completed schedule targets are not replayed over a later manual position.
- Programs are grouped into independently collapsible time-program and sensor-program sections. Sections start expanded, while individual programs start collapsed.
- Administrators can reorder programs within each group; order is persisted with the configuration.
- Removed the explanatory 0%/100% direction labels from position sliders.
- Completed English translations for dynamic position/tilt labels and opening-program status text.
- Opening-program actions continue to support selecting a target position and optional blind tilt.


## 1.0.0

- Renamed the product to Shutter Manager across the user interface, integration metadata, card registration, documentation, and release archives. The Home Assistant domain `rollladenplaner` and old card/resource aliases remain for compatibility.
- Added English card and guide translations with a persistent 🇩🇪 / 🇬🇧 language picker in Settings.
- Added editable full-program copies with unique program and action IDs.
- Reset saved program expansion state for this release so programs open collapsed by default.
- Prepared version 1.0.0 HACS and manual release archives.

## 0.10.1

- Prepared the integration for installation as a custom HACS repository.
- Added HACS metadata, repository references, an MIT license, and public installation instructions.
- Added reproducible integration and manual ZIP archives, along with validation and release workflows.
- Movement logic is unchanged from version 0.10.0.

## 0.10.0

- Added pencil icons for editing programs, devices, and sensor display names.
- Added opening programs with selected days, time windows, target positions, and blind tilt.
- Opening priority remains active until all contacts close; afterward, active temperature/brightness shading takes priority, followed by the current schedule or the original position.
- Opening priority and the original position are preserved across restarts.
