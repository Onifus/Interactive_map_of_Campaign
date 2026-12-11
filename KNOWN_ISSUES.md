# Known issues

- The city/detail map is now a deterministic, settlement-specific editable plan, but it is not yet a full context-aware procedural generator.
- Route editing currently places a three-point route; selecting and editing individual points is planned.
- Player mode is a local visibility presentation mode, not a secure multi-user boundary.
- Search currently indexes settlements only.
- Local storage is used for the first iteration; IndexedDB is planned for larger projects.
- The npm .cmd shim can remain open in the managed shell after a build; the direct TypeScript/Vite commands documented in TESTING.md complete normally.
