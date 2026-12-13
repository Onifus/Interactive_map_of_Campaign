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
- [x] Imperative camera transform and settled-gesture LOD commit for responsive wheel zoom
- [x] Route culling and focused-city deep-zoom geometry budget
- [ ] IndexedDB project store and migration layer
- [ ] Spatial index for large worlds
- [ ] Worker-backed generation
- [x] Azgaar v1.162.0 runtime embedded as a local geographic data engine
- [x] FMG.pack bridge for cells, height, features, rivers, routes, settlements and states
- [x] Studio physical atlas renderer with semantic zoom and hidden Azgaar bootstrap
- [x] Playwright continuous zoom suite with 12 zoom screenshots and edit/reload coverage
- [ ] Azgaar .map / GeoJSON round-trip adapters after compatibility review

## Stage F — shared geographic data contract

- [x] Read and normalize Azgaar runtime geographic data into stable Fantasy World Studio records
- [ ] Read and normalize imported Azgaar `.map` files into the same records
- [ ] Preserve manual objects and provenance when regenerating imported geographic data
- [ ] Export Studio edits back to an Azgaar-compatible map without dropping GM-only data
- [ ] Add spatial tiles/LOD coordination for the shared data model
- [ ] Add village, city, fortress, forest, mountain and coastline fixture assertions

