# Changelog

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
- Increased local city-plan density with streets, walls, gates, roofs and a highlighted river.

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
