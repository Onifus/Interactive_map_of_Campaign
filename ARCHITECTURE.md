# Architecture

The current application has two explicit map engines. The default is the real Azgaar runtime; the previous compact renderer remains an explicit fallback:

Studio seed -> embedded Azgaar generator -> Azgaar geographic model -> Azgaar SVG renderer/editor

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
- src/components/AzgaarMapEngine.tsx — same-origin embedded Azgaar runtime, seed handoff and readiness chrome.
- public/Fantasy-Map-Generator/ — built Azgaar v1.162.0 runtime kept separate from Studio React modules.

## Coordinate system

All map content is authored in a 1200 x 800 world coordinate space. The map canvas applies one absolute camera transform for zoom and pan. Terrain, roads, rivers, settlements and buildings share the same coordinates; LOD changes only the density of rendered geometry. This prevents a location scene from being swapped in and keeps object placement independent from viewport size.

## Extension boundary

The next generation of the codebase should move mutators into feature modules and establish a shared geographic data contract:

- features/world for world data and migrations
- features/generation for deterministic generators
- features/map-editor for tools and history
- features/rendering for canvas/SVG layers and viewport culling
- features/encyclopedia for linked records
- services/persistence for IndexedDB and import adapters

The current implementation follows the separation in the Studio fallback and preserves Azgaar's own state/generator/editor/renderer boundary in the embedded runtime. The remaining architectural work is the `.map` / GeoJSON adapter, provenance-safe regeneration, worker-backed generation and spatial indexing. Until that bridge exists, the two engines intentionally do not pretend to share all object edits.

