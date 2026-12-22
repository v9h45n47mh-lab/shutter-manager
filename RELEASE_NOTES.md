# Shutter Manager 1.12.0

- Added an Ad-hoc movements tab to the main Shutter Manager card using the existing shared UI Kit play/start icon. Select an individually configured shutter or blind and use the shared Up, Stop and Down controls, shutter height slider, or blind height endpoints and tilt slider. Height uses Up=100 and Down=0; tilt always retains percentage labels.
- Reused the production manual-card rendering and motor pipeline. The tab derives its device choices from globally configured covers filtered by native HA read access; it requires existing control/manage and native control permissions for commands. Its built-in read-only context creates no saved card profile or program. Standalone manual-card configurations remain independent.
- Preserved device selection and focused slider input across main-card polling and tab changes. The manual module loads on demand, with both current and legacy resource routes supported. Updated both guides and permission documentation.
- Added backend and real-card browser regressions for device selection, native directions/Stop, height/tilt, read-only and denied-device users, profile isolation, contact interlocks, polling/focus, English and responsive light/dark views. Existing time programs, planned one-time actions and the two-second tilt-to-height sequence retain their behavior. The original pinned UI Kit 1.7.0 bundle is unchanged.

Restart HA Core and reload the browser/app. The new tab uses the covers already selected in the general Settings.
