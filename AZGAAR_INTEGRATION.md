# Azgaar map core

Fantasy World Studio embeds a locally built Azgaar Fantasy Map Generator runtime as its geographic data engine. The visible map is rendered by Fantasy World Studio from a normalized snapshot of the same-origin `window.FMG.pack` model. Azgaar still owns the real generation algorithms for heightmap, coastline, hydrology, biomes, political regions, settlements and routes; Studio owns the physical atlas presentation, semantic zoom and editor overlays.

## Source and license

- Project: [Azgaar/Fantasy-Map-Generator](https://github.com/Azgaar/Fantasy-Map-Generator)
- Version used for this slice: `v1.162.0`
- License: MIT (see `public/Fantasy-Map-Generator/` runtime notice and the upstream repository)
- Built runtime: `public/Fantasy-Map-Generator/`
- Build command used: `npm run build` in the upstream checkout, then `node scripts/pwa-precache.mjs dist`

The upstream code was inspected as separate generators, model state, editors and renderers. The runtime is hosted in a full-size, opacity-zero same-origin iframe so its viewport remains valid for generation but its SVG is not presented as the product surface. `src/map-engine/azgaar/bridge.ts` extracts cells, vertices, features, rivers, routes, burgs and states, then assigns stable adapter ids such as `cell-123`, `river-4`, `route-18` and `burg-27`. The seed is passed through the URL, so the data snapshot is deterministic for a selected seed.

The old Studio renderer is still available through the `Studio shell` switch as a reversible fallback. Imported `.map` round-trip and full export compatibility remain future work; the current bridge reads live FMG data and persists Studio-authored custom building overrides without mutating upstream pack state.

Watabou's TownGeneratorOS was evaluated for settlement geometry but is GPL-3.0; its code is not copied into this MIT application.
