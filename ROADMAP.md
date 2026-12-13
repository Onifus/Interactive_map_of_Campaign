# Roadmap

## Stage A — functional foundation

- [x] React/Vite application shell
- [x] Stable world coordinate model
- [x] World / region / location navigation state
- [x] Cursor-centered zoom, pan, minimap and compass
- [x] Local persistence and JSON export/import
- [x] Layer visibility and GM/Player view

## Stage B — creative editor

- [x] Forest patch placement
- [x] Route placement
- [x] Marker and label placement
- [x] Settlement inspector and editable metadata
- [x] Undo / redo
- [ ] Multi-point route editing
- [ ] Selection rectangle and object transforms
- [ ] Brush palettes, opacity and layer locking

## Stage C — connected locations

- [x] Continuous settlement LOD surface in the world map
- [x] Editable global-coordinate buildings
- [ ] Region submaps with independent geometry
- [x] Context-aware deterministic settlement footprint, roads and parcels
- [ ] Regeneration locks and object-level provenance
- [ ] Floors, interiors and dungeon maps

## Stage D — worldbuilding

- [ ] Search across locations, characters, factions and notes
- [ ] Linked encyclopedia records
- [ ] Quest and event relationships
- [ ] Fog of War reveal state
- [ ] Share-safe player export

## Stage E — scale and polish

- [x] Reference-driven parchment texture and layered terrain pass
- [x] Seamless world-to-city LOD with no scene swap
- [x] Canvas terrain renderer with deterministic coast, islands, relief and forest detail
- [x] Viewport culling for dense settlement geometry
- [ ] IndexedDB project store and migration layer
- [ ] Spatial index for large worlds
- [ ] Worker-backed generation
- [ ] Azgaar .map / GeoJSON adapters after compatibility review
- [x] Playwright seamless-zoom regression suite across two seeds
