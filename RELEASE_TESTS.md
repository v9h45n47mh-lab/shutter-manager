# Release validation — 1.12.1

- 411 local Python tests passed. Backend movement, opening/contact behavior, scheduled actions, profile storage and native/central permissions are unchanged.
- The required Ad-hoc browser suite now opens the real native select menu, commits a choice with the keyboard and checks that the original element remains connected and the picker closes. Repeated changes preserve the original selector and focus; command replies also retain it. Choosing a device performs no actuator command.
- Existing Ad-hoc direction/Stop, height/tilt, polling, tab selection, English, native/role denial and standalone-card browser coverage is retained. Views cover 320/390/1100 px in light/dark themes against the unchanged shared UI Kit.
- Publication requires the complete backend, real Wecker interoperability, unchanged upstream UI Kit build/unit/browser, all application browser suites, HACS and Hassfest gates for the exact release commit. Chromium runs in GitHub Actions; actuator I/O is simulated.

Restart HA Core and reload the browser/app. No configuration change is needed.
