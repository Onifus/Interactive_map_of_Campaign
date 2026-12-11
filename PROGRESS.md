# Progress

## 2026-12-09 — first working stage

Implemented a runnable map editor in src:

- dark cartographic studio shell
- interactive SVG world map with terrain, political borders, forests, routes, settlements and markers
- pan and cursor-centered zoom
- world / region / location navigation state
- settlement selection and editable inspector fields
- local detail map with editable building list
- forest, route, marker and label placement tools
- layer visibility panel
- GM / Player visibility mode
- undo / redo
- localStorage autosave
- JSON export/import
- minimap, compass, scale and cursor/status readout
- keyboard shortcuts for tools and save/undo/redo
- animated world-to-city camera transition
- seed-stable varied tree clusters and layered mountain relief
- settlement-specific city plan geometry
- parchment map texture, contour relief, coastline edging and illustrated forest/mountain rendering
- denser city-plan streets, walls, gates, roofs and river treatment for the world-to-city transition
- wheel-driven Google Maps-style level of detail: settlements resolve into footprints, roads and building blocks without a scene swap
- rAF-throttled wheel input and memoized static terrain layers to keep deep zoom responsive
- CSS camera transform with crisp vector state committed after scroll, plus denser fine-grained city blocks at deep zoom
- focused-city detail rendering so unselected settlements do not add unnecessary scroll-time geometry
- city LOD now masks terrain under the settlement and renders a road hierarchy, city rings and roofed house parcels

## Next handoff

The next high-value step is to move editing into feature modules and add persistent multi-map nodes. The current location map is intentionally a real editable surface, but it still uses a deterministic sample layout rather than a full procedural city generator.
