# Shutter Manager 1.12.1

- Fixed the Ad-hoc device picker reopening after a selection. The original native selector now stays mounted while only the selected device controls and feedback are updated; selection changes no longer recreate and programmatically refocus the selector.
- Kept the selector stable across command replies and refreshes when its options are unchanged. Re-selecting the same device does not redraw it. Existing shared UI Kit presentation, motor commands, contact checks, permissions and standalone card settings are unchanged.
- Added browser regressions for committing a real native picker selection, its closed state afterward, selector identity/focus during repeated device changes and command replies, and no movement caused by choosing a device. These run alongside the existing desktop/mobile, light/dark, English and permission checks. Updated both guides.

Restart HA Core and reload the browser/app to replace the cached frontend module.
