# Changelog

## 0.4.5 — 2026-12-14

- Reworked village LOD into a compact organic settlement with an irregular common, fields/gardens, winding local lanes and roofed house glyphs.
- Corrected village physical sizing and removed the oversized radial arrival-road impression.
- Kept the selected village visible during focus so the map transitions continuously into the village instead of dropping back to an icon.
- Added Playwright coverage for a generated village with houses, local roads and a persistent marker.

## 0.4.4 — 2026-12-13

- Fixed the one-frame camera rollback when a provisional wheel transform was committed to the SVG `viewBox` and canvas renderer.
- Made the settled terrain redraw layout-synchronous and added frame-level Playwright coverage for the camera/view transition.

## 0.4.3 — 2026-12-13

- Fixed wheel zoom allowing the browser page to scroll underneath the map, which caused an apparent upward jump after zooming.
- Registered the atlas wheel handler as non-passive and added a Playwright regression check for stable page/stage position.

## 0.4.2 — 2026-12-13

- Added physical Azgaar map metrics and actual biome catalog normalization to the bridge.
- Reworked the visible atlas around viewport-canvas terrain and an SVG semantic layer with a relative provisional camera transform, preventing zoom drift at deep levels.
- Added stable spatial tile descriptors, neighboring preload bounds, viewport culling and telemetry for the first tile/LOD coordination slice.
- Added lazy worker-backed settlement detail generation with a bounded LRU cache and reload-safe cancellation.
- Rebuilt settlement detail around context-aware organic blocks, routes/rivers, physical building footprints and metre-scaled roads, walls and roofs.
- Added a clean high-detail ground pass so coarse Azgaar cell polygons do not cover city/street detail.
- Expanded Playwright acceptance to 17 screenshots, a recorded video, physical zoom to about 3.9 m/px, deep building selection, persistence, five seeds and rapid-wheel frame measurements.

## 0.4.1 — 2026-12-13

- Fixed wheel-zoom lag by keeping camera motion outside the React render path and committing LOD after the gesture settles.
- Added viewport culling for Azgaar rivers/routes and focused-city detail culling at deep zoom.
- Disabled expensive SVG filters while the camera is moving, restoring the full cartographic treatment when it stops.

## 0.4.0 — 2026-12-13

- Replaced the visible Azgaar iframe map with a Studio-owned physical atlas renderer.
- Added a documented `FMG.pack` adapter for geographic cells, height, features, rivers, routes, settlements and states.
- Added explicit initialization phases and a retryable error state; a 1×1 bootstrap viewport bug that broke Azgaar heightmap generation was fixed.
- Added semantic zoom from atlas to generated settlement streets, parcels, roofed buildings and editable custom building overrides without a scene swap.
- Added persisted custom building rename/add interactions and a built-in map tool strip for routes, markers and labels.
- Removed the embedded analytics request and added a local favicon to keep the startup diagnostic clean in offline environments.
- Replaced the old iframe-based Azgaar Playwright test with a 16-screenshot acceptance flow.

## 0.3.0 — 2026-12-13

- Changed the default map core to an embedded Azgaar Fantasy Map Generator v1.162.0 runtime.
- Added the `Azgaar core` / `Studio shell` engine switch so the previous editor remains a reversible fallback.
- Passed the Studio seed into the real generator and added a readiness check that waits for the generator loading layer to finish.
- Added upstream source, MIT license and integration documentation.
- Added a Playwright vertical-slice suite with 11 screenshots, geographic layer checks, edit/save/reload and different-seed coverage.
- Documented that the shared `.map` / GeoJSON bridge is still pending.

## 0.2.0 — 2026-12-13

- Replaced the separate world/location renderer path with one continuous global atlas.
- Added schema version 2 terrain geometry for deterministic coastlines, islands and mountain ridges.
- Added canvas terrain rendering with ocean texture, relief, forest LOD and high-density deep-zoom backing pixels.
- Reworked settlements into world-anchored irregular footprints with connected roads, parcels and selectable buildings.
- Added legacy world migration for missing terrain and old local building coordinates.
- Added `npm run test:atlas` Playwright coverage for two seeds, cursor zoom, settlement LOD, building selection and reload persistence.

## 0.1.0 — 2026-12-09

- Created Fantasy World Studio React/Vite foundation.
- Added map-first dark cartographic UI direction.
- Added editable world data model and local persistence.
- Added map navigation, layers, tools, inspector and detail map.
- Added project JSON import/export.

## 0.1.1 — 2026-12-11

- Reworked the map renderer toward the approved parchment/cartographer direction.
- Added water and paper grain, contour relief, coastline edging, more terrain regions and a title cartouche.
- Replaced flat tree triangles with varied multi-layer forest glyphs and expanded mountain ranges with ridge detail.
- Increased settlement LOD density with streets, walls, roofs and a highlighted river.

## 0.1.2 — 2026-12-11

- Added Google Maps-style level of detail: distant settlement glyphs resolve into city footprints, roads and building blocks while staying in the world scene.
- Extended world zoom range and removed passive-wheel console errors.

## 0.1.3 — 2026-12-11

- Throttled wheel zoom to one viewport update per animation frame.
- Memoized stable forest, tree and mountain SVG layers to reduce scroll-time rerender work.
- Moved interactive camera motion to a composited CSS transform and committed the crisp SVG viewport after scrolling.
- Rebalanced city LOD toward many smaller building blocks instead of a few oversized rectangles.
- Limited dense city geometry to the focused settlement while keeping lightweight silhouettes for other settlements.
- Added a city ground mask, ring roads, radial streets and roofed building parcels to the focused settlement LOD.

