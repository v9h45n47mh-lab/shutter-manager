# Release validation — 1.12.2

- Current status browser coverage checks shutters and blinds at 100%/0%, numeric strings, intermediate values (including near-endpoint values) and missing/invalid heights in German and English. Tilt retains percentage labels; rendering and refreshes perform no motor commands.
- Current status layout is checked at 320/390/1100 px with light/dark themes. Existing shared UI Kit styling, permissions, history, Ad-hoc and manual controls remain covered by the complete suite.
- Publication requires successful Python, interoperability, upstream UI Kit, browser, release-layout, HACS and Hassfest checks for the exact release commit. Chromium runs in GitHub Actions with simulated actuator I/O.

Restart HA Core and reload the browser/app.
