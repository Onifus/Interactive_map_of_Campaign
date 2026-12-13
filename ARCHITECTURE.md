# Architecture

The current application has two explicit map engines. The default is a Studio-owned physical atlas renderer fed by the real Azgaar geographic model; the previous compact renderer remains an explicit fallback:

Studio seed -> hidden full-size Azgaar bootstrap -> FMG.pack bridge -> Studio physical canvas/SVG renderer -> Studio editor

Fallback path:

Studio world data -> deterministic terrain/generation -> canvas terrain + SVG data overlay -> Studio shell

## Current modules

- src/types.ts — stable domain types and coordinate contracts.
- src/data.ts — seed world, layer metadata and new-world factory.
- src/map-engine/prng.ts — deterministic hash, random and noise primitives.
- src/map-engine/worldGenerator.ts — seed-derived coastlines, islands and mountain ranges.
- src/map-engine/atlasRenderer.ts — canvas terrain, water texture, relief and vegetation LOD.
- src/storage.ts — local persistence and project download.
- src/components/MapCanvas.tsx — viewport, pointer interaction and SVG data overlay over the canvas terrain.
- src/components/Inspector.tsx — settlement editing and layer control.
- src/components/LeftRail.tsx — tool selection and editor commands.
- src/components/TopBar.tsx — navigation, search, project actions and modes.
- src/App.tsx — composition, history, persistence and mutation orchestration.
- src/map-engine/azgaar/types.ts — stable adapter records for Azgaar geographic data.
- src/map-engine/azgaar/bridge.ts — same-origin `FMG.pack` extraction and stable ids.
- src/map-engine/detailGenerator.ts — deterministic local settlement roads, blocks, fields, gardens and buildings.
- src/components/AzgaarAtlasEngine.tsx — initialization state machine, camera, canvas terrain, semantic zoom and editor interactions.
- src/components/AzgaarMapEngine.tsx — legacy visible iframe prototype retained only as a reversible fallback artifact.
- public/Fantasy-Map-Generator/ — built Azgaar v1.162.0 runtime kept separate from Studio React modules.

## Coordinate system

Azgaar data stays in its native geographic coordinate space (`snapshot.width` × `snapshot.height`). The atlas camera applies one transform to the entire surface, so coast, terrain, rivers, roads, settlements and generated buildings preserve their world positions during wheel zoom. Legacy Studio manual tools continue to store 1200 × 800 coordinates and are projected into the Azgaar surface for custom overlays. LOD changes density, not coordinate systems or scenes.

## Extension boundary

The next generation of the codebase should move mutators into feature modules and establish a shared geographic data contract:

- features/world for world data and migrations
- features/generation for deterministic generators
- features/map-editor for tools and history
- features/rendering for canvas/SVG layers and viewport culling
- features/encyclopedia for linked records
- services/persistence for IndexedDB and import adapters

The current implementation follows the separation in the Studio renderer and preserves Azgaar's own state/generator/editor boundary inside the bootstrap runtime. The remaining architectural work is imported `.map` / GeoJSON round-trip, provenance-safe regeneration, worker-backed generation, tile caching and a larger-world spatial index.
