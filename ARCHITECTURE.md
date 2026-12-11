# Architecture

The first iteration follows a lightweight version of the model used by mature fantasy map tools:

world state -> map actions -> SVG renderer -> app shell

## Current modules

- src/types.ts — stable domain types and coordinate contracts.
- src/data.ts — seed world, layer metadata and new-world factory.
- src/storage.ts — local persistence and project download.
- src/components/MapCanvas.tsx — viewport, pointer interaction and SVG map rendering.
- src/components/Inspector.tsx — settlement editing and layer control.
- src/components/LeftRail.tsx — tool selection and editor commands.
- src/components/TopBar.tsx — navigation, search, project actions and modes.
- src/App.tsx — composition, history, persistence and mutation orchestration.

## Coordinate system

All map content is authored in a 1200 x 800 world coordinate space. The map canvas applies a viewport transform for zoom and pan. This keeps object placement independent from viewport size and prepares the project for spatial indexing and nested local maps.

## Extension boundary

The next generation of the codebase should move mutators into feature modules:

- features/world for world data and migrations
- features/generation for deterministic generators
- features/map-editor for tools and history
- features/rendering for SVG/canvas layers
- features/encyclopedia for linked records
- services/persistence for IndexedDB and import adapters

The Azgaar architecture review supports this direction: its current documentation separates state, generators, editors and renderers, while also treating persistence and the application shell as independent concerns.
