# Progress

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

The next high-value step is to move the renderer and generators into feature modules, then add worker-backed tile generation and richer hydrology. The current terrain is deterministic and continuous, but it remains a compact procedural atlas rather than a full hydrological simulation.
