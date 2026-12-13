# Azgaar map core

Fantasy World Studio now embeds a locally built Azgaar Fantasy Map Generator runtime as its default map core. The embedded engine is the real generator and editor: it owns the heightmap, coastline, hydrology, biomes, political regions, settlements, routes, SVG rendering and its continuous viewport zoom.

## Source and license

- Project: [Azgaar/Fantasy-Map-Generator](https://github.com/Azgaar/Fantasy-Map-Generator)
- Version used for this slice: `v1.162.0`
- License: MIT (see `public/Fantasy-Map-Generator/` runtime notice and the upstream repository)
- Built runtime: `public/Fantasy-Map-Generator/`
- Build command used: `npm run build` in the upstream checkout, then `node scripts/pwa-precache.mjs dist`

The upstream code was inspected as separate generators, model state, editors and renderers. The first integration keeps that boundary intact by hosting the complete upstream runtime in an iframe under the same origin. The seed from Fantasy World Studio is passed through the URL, so regeneration is deterministic for the selected seed and the generator remains fully interactive.

The old Studio renderer is still available through the `Studio shell` switch while the data bridge and shared save format are completed. It is intentionally not presented as the finished replacement for the Azgaar core.

Watabou's TownGeneratorOS was evaluated for settlement geometry but is GPL-3.0; its code is not copied into this MIT application.

