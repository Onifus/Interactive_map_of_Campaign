# Progress

## 2026-12-14 — Compact village LOD and connected local roads

Reworked the village scale so a village reads as a small settlement embedded in its landscape instead of a city-sized empty footprint:

- selected villages remain mounted while the camera focuses and zooms, so the settlement marker does not disappear during the transition
- village generation now uses a compact physical radius, 12–36 deterministic homes, a shared green/common, garden fields and no long-distance radial arrival roads
- village LOD renders an irregular hamlet ground with fields/gardens, three short winding local lanes and roofed house glyphs before the physical street-detail threshold; the deep view still uses the same world coordinates and editable objects
- Playwright now selects a real generated village and verifies its houses, local roads and marker during zoom; the evidence screenshot is stored outside the repository

## 2026-12-13 — Atomic camera commit without rollback frame

Removed the visible rollback at the end of a wheel gesture:

- the settled viewport now updates SVG `viewBox` and canvas terrain in `useLayoutEffect`
- the provisional camera transform is cleared only after those new pixels are ready, so the old committed view is never painted between zoom steps
- Playwright now watches the camera and `viewBox` transition frame by frame and fails if the transform is cleared while the old view is still active

The fix keeps the existing cursor-centered world coordinate math and does not add a scene handoff.

## 2026-12-13 — Wheel anchor and page-scroll lock

Fixed the remaining zoom jump reported during wheel navigation:

- wheel input is now captured by an explicit non-passive listener, so Chromium cannot scroll the page underneath the atlas while the camera zooms
- the existing cursor-centered viewport math remains the single source of truth; React only receives the settled viewport commit
- Playwright now asserts that wheel zoom leaves both `window.scrollY` and the map stage's vertical position unchanged

TypeScript, Vite production build, continuous-atlas Playwright coverage and the full Azgaar acceptance flow pass after the fix.

## 2026-12-13 — Physical scale, viewport rendering and lazy detail slice

Implemented the first audit-driven map-core refactor without replacing the Azgaar/React/TypeScript foundation:

- `FMG.pack.biomes` is normalized into stable biome records instead of classifying terrain from numeric modulo rules.
- The bridge now exposes real physical metrics (`worldWidthKm`, `worldHeightKm`, `metersPerWorldUnit`, generator version); the zoom readout is expressed in metres/kilometres per pixel and levels 0–20 are backed by viewport math.
- The visible map uses a canvas terrain viewport plus an SVG semantic layer. The SVG `viewBox` and canvas are rendered from the current world bounds; the provisional wheel transform is relative to the last committed viewport, so it cannot double-apply camera motion.
- `TileManager` now returns stable seed/version/coordinate tile descriptors with neighboring preload bounds and viewport culling. This is the coordination slice; persistent terrain tile content and worker tile rasterization are still follow-up work.
- Settlement details are generated lazily in an LRU cache and a module worker. Generation receives nearby Azgaar cells, routes, rivers and physical metrics, and reload cancellation no longer permanently kills the worker.
- Settlement geometry now uses organic block placement, non-overlapping parcels, context-aware arrival roads, central civic space and metre-sized footprints for houses, keeps, markets and warehouses. At street scale, coarse geographic cells and district polygons are hidden so they do not cover the actual building detail.
- The acceptance flow now records a Playwright video, drives the map to about 3.9 m/px, verifies tile/detail telemetry, edits and reloads a building, checks five deterministic seeds and measures rapid-wheel animation frames.

Latest local Chrome measurement: 129 animation frames in 2.2 s, maximum frame gap 33.4 ms, 5 frames over 32 ms; the physical deep view contained 54 generated buildings, 19 local road elements and 31 cached settlement details. Evidence is stored outside the repository in the Codex visualization evidence directory.

This is a functioning vertical slice, not yet the final professional atlas renderer: true persistent terrain tiles, cross-tile seam tests, interpolated multi-resolution height shading and authored illustration assets remain open.

## 2026-12-13 — Wheel zoom performance pass

Measured the lag reported during wheel zoom in Chrome and moved camera motion out of the React render loop:

- wheel and pan now update the camera with an imperative `translate3d` transform and commit the crisp semantic LOD only after the gesture settles
- zoom readout updates directly during the gesture, so the App and the full atlas tree do not rerender for every wheel event
- visible rivers and roads are culled by the current world bounds
- deep zoom renders dense buildings only for the focused settlement; nearby settlements keep lightweight markers
- expensive SVG filters and high-quality shape rendering are disabled only while the camera is moving

The Playwright measurement reaches 124 animation frames in a 2.2 s rapid-wheel run; the final deep view contains 126 focused-city buildings instead of 728 and 30 visible route elements instead of 123 at the tested camera position.

## 2026-12-13 — Azgaar data bridge and continuous physical atlas

Replaced the visible Azgaar page with a Studio-owned renderer backed by the real `FMG.pack` model:

- same-origin bridge reads Azgaar cells, vertices, heights, features, rivers, routes, burgs and states
- physical atlas is the default surface: water, terrain tones, relief ridges, forests, rivers and roads are rendered in Studio canvas/SVG layers
- the Azgaar runtime is a hidden full-size bootstrap engine, never the visible map or a city-page handoff
- initialization now exposes app, resources, geography, renderer, editor, ready and retryable error states
- wheel zoom stays on one camera from atlas scale through organic settlement roads, blocks, roofed buildings and individual building selection
- settlement geometry is deterministic from the Azgaar burg id and world seed; manual building overrides persist in the Studio world file
- Playwright acceptance now covers 16 screenshots, 12 zoom levels, zoom-out, building edit/add, reload persistence, new-world regeneration and console/network diagnostics
- a recovery point is stored at `backups/map-core-before-data-renderer-2026-12-13`

Measured cold start to `ready` in Playwright: about 1.9–3.9 seconds on the local Vite server. The remaining known diagnostic noise is limited to Azgaar's offline font request and benign generator warnings for some seeds; no page errors or application exceptions remain.

## 2026-12-13 — Azgaar map core vertical slice

Stopped extending the compact procedural renderer as if it were the final geographic engine. The app now boots with a locally embedded build of Azgaar's Fantasy Map Generator v1.162.0 as the default map core:

- real Azgaar generation pipeline for heightmap, coastline, hydrology, biomes, political regions, settlements and routes
- real SVG map renderer and continuous viewport zoom/editing inside the embedded runtime
- deterministic Studio seed passed into the embedded generator
- Studio shell retained as an explicit fallback through the `Studio shell` switch
- local MIT/source/license documentation in `AZGAAR_INTEGRATION.md`
- a backup of the previous core at `backups/map-core-before-azgaar-2026-12-13`
- Playwright vertical-slice evidence: 11 screenshots covering world, zoom levels, neighbor pan, edit, save/reload and a different seed

The visible surface is now the Studio renderer. The embedded runtime remains the geographic data engine; full `.map` round-trip export/import is still a separate compatibility stage.

## 2026-12-13 — map core revision

Reworked the map core around one continuous global coordinate space:

- deterministic terrain geometry for coastlines, islands and mountain ranges
- canvas terrain renderer with ocean texture, elevation noise, hillshaded ridges and forest density LOD
- no world-to-city scene swap; settlement footprints, roads, parcels and buildings stay globally anchored
- viewport culling for dense settlement detail and high-density canvas backing pixels for deep zoom
- legacy migration for missing terrain and old local building coordinates
- selectable building objects and a two-seed Playwright seamless-zoom regression test

## 2026-12-09 — first working stage

Implemented a runnable map editor in src:

- dark cartographic studio shell
- interactive SVG world map with terrain, political borders, forests, routes, settlements and markers
- pan and cursor-centered zoom
- world / region navigation state over one continuous atlas
- settlement selection and editable inspector fields
- settlement LOD with editable building list in global coordinates
- forest, route, marker and label placement tools
- layer visibility panel
- GM / Player visibility mode
- undo / redo
- localStorage autosave
- JSON export/import
- minimap, compass, scale and cursor/status readout
- keyboard shortcuts for tools and save/undo/redo
- seed-stable terrain, vegetation and settlement geometry
- parchment map texture, contour relief, coastline edging and illustrated forest/mountain rendering
- denser settlement LOD streets, walls, roofs and river treatment in the world scene
- wheel-driven Google Maps-style level of detail: settlements resolve into footprints, roads and building blocks without a scene swap
- rAF-throttled wheel input and memoized static terrain layers to keep deep zoom responsive
- CSS camera transform with crisp vector state committed after scroll, plus denser fine-grained city blocks at deep zoom
- focused-city detail rendering so unselected settlements do not add unnecessary scroll-time geometry
- city LOD now masks terrain under the settlement and renders a road hierarchy, irregular footprints and roofed house parcels

## Next handoff

The next high-value step is a deliberate `.map` / GeoJSON bridge and shared save contract, followed by tile/LOD coordination between the Studio shell and Azgaar data. Do not remove the backup or call the old renderer equivalent to Azgaar's geographic core.

