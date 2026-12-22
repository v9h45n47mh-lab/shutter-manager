# Release validation — 1.12.0

- 411 local Python tests passed, including the built-in Ad-hoc context, existing control/native permissions, view filtering, removed devices, rejection of profile writes and scheduling from this direct-only context, motor pipeline reuse and retained opening interlocks.
- A required production WebSocket/storage browser suite opens the actual main card and lazy-loaded controls. It covers shared navigation/icon, all configured readable devices, individual selection, native Up/Stop/Down, shutter height and blind tilt, endpoint labels, main polling without losing focus, tab round-trip selection, English, denied and read-only users, and absence of saved programs or a built-in card profile.
- Browser views cover 320/390/1100 px in light/dark themes. Existing standalone/manual-instance, program, timetable, settings, opening/shading, failed-history and UI Kit parity suites remain required.
- Publication requires the complete backend, real Wecker interoperability, unchanged upstream UI Kit build/unit/browser, all application browser suites, HACS and Hassfest gates for the exact release commit. Chromium runs in GitHub Actions; actuator I/O is simulated.

The original UI Kit 1.7.0, protocol 7, stored programs, access grants and two-second tilt-to-height delay remain effective. Restart HA Core and reload the browser/app.
