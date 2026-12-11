# Autonomous development rules

- Keep the map the dominant surface. Do not turn the editor into a card dashboard.
- Keep world data, generators, editors and renderers separate as features grow.
- Every map object needs a stable id and world coordinates.
- Preserve manual objects when adding procedural regeneration.
- Use reversible edits and keep undo/redo coverage for mutating interactions.
- Keep GM-only information out of player exports once shared/exported sessions are introduced.
- Update PROGRESS.md, ROADMAP.md, CHANGELOG.md and TESTING.md after meaningful stages.
- Run the TypeScript check and Vite production build before handing off an iteration.
