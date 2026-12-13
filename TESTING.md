# Testing

## Latest audit slice — 2026-12-14

- `npm exec tsc -b` — passed.
- `npm run build` — passed; Vite production bundle includes the settlement detail worker.
- Playwright Chromium acceptance at 1440×900 — passed: 4,185 Azgaar cells, 568 settlements, 30 rivers, physical metrics, hidden bootstrap iframe, 12 continuous zoom screenshots, additional physical zoom to 3.9 m/px, 54 generated buildings, 19 local road elements, 31 cached settlement details, building rename/add, reload persistence and five deterministic seeds.
- Playwright village LOD regression — passed: generated village `Larkfield Green` rendered 17 house glyphs, 7 local roads and a visible marker after focus and wheel zoom.
- Playwright rapid-wheel measurement — passed: 132 animation frames in 2.2 s, maximum observed gap 33.4 ms, 2 gaps over 32 ms. The committed viewport uses canvas/SVG bounds; the moving camera uses only a relative provisional transform.
- Playwright wheel-anchor regression — passed: `window.scrollY` and the atlas stage's vertical position remain unchanged during wheel zoom; the wheel listener is explicitly non-passive.
- Playwright camera-commit regression — passed: no frame clears the provisional camera transform while the previous SVG `viewBox` is still active; the settled view updates atomically with the layout-synchronous canvas redraw.
- Playwright video evidence — recorded in the external Codex visualization evidence directory. The regular Playwright Chromium fallback was used because the browser plugin was unavailable in this environment.

## Automated checks

- TypeScript project check: node node_modules/typescript/bin/tsc -b --pretty false — passed.
- Vite production build: node node_modules/vite/bin/vite.js build — passed.
- Playwright Chromium smoke flow — passed: world render, canvas terrain, settlement vectors, forest placement and undo, zero console/page errors.
- Playwright visual pass at 1440×900 — passed: parchment texture, relief layers, generated islands and dense settlement LOD render without console/page errors.
- Playwright LOD zoom flow — passed: wheel over Aurelia stays in the world scene and reveals city footprint, roads and building blocks at 311% with zero console/page errors.
- Playwright rapid-scroll performance flow — passed: 54 animation frames in 900 ms, maximum measured frame gap 33 ms, zoom reached 480%, zero console/page errors.
- Playwright camera-layer pass — passed: camera motion runs outside the React render path, deep zoom stays in the world scene, and dense city blocks remain visible at 480%.
- Playwright selected-city rendering pass — passed: only the focused settlement mounts dense building blocks; unselected settlements keep lightweight footprints.
- Playwright city streets/buildings pass — passed: city base masks the underlying forest, major/ring streets render, and dense roofed buildings remain visible at 480%.
- Playwright continuous-atlas regression — passed: two generated seeds, cursor-centered wheel zoom, same-world settlement LOD, connected road paths, selectable buildings, reload persistence and zero console/page errors.
- Playwright Azgaar data-engine acceptance — passed: actual `FMG.pack` snapshot (4,185 cells, 568 settlements, 30 rivers and 460 routes), physical atlas screenshot, 12 continuous zoom screenshots, deep building detail, zoom-out, custom building rename/add, reload persistence and new-world generation. Evidence is stored outside the repository under the Codex visualization evidence directory.
- Playwright rapid-wheel performance measurement — passed in the previous pass: 124 animation frames in 2.2 s on Chrome at 1440×900, maximum observed frame gap 83 ms; the moving camera itself stays outside the React render loop.

## Manual acceptance checks

Verified in the running Vite app through native Chrome at 150% browser zoom:

- [x] Load the workspace and confirm the map remains dominant at desktop size
- [x] Search for `Thornmere`, focus the result, edit the settlement name, then undo
- [x] Focus a settlement in the continuous atlas
- [x] Toggle the Terrain layer off and back on
- [x] Activate Forest brush, place a forest patch, then undo it

- [x] Create a new world
- [x] Edit a settlement name and description
- [x] Add a forest patch
- [x] Add a route
- [x] Add a marker or label
- [x] Focus a settlement without leaving the world atlas
- [x] Zoom from world view into a settlement without a scene swap
- [x] Verify forest and mountain detail remains vector-rendered at higher zoom levels
- [x] Verify newly placed forest patches receive different deterministic shapes and tree layouts
- [x] Verify the reference-driven terrain pass renders paper grain, coast edging, contour lines and settlement detail
- [x] Wheel over a settlement until its city footprint, roads and building blocks are revealed without a scene swap
- [x] Add a local building
- [x] Select an individual building at deep zoom
- [x] Undo and redo a mutation
- [x] Toggle layers
- [x] Search for a settlement
- [x] Export and import JSON
- [x] Refresh and restore from local storage

## Not yet covered

- Touch gestures
- Spatial performance with thousands of objects
- Imported `.map` compatibility and GeoJSON export
- Full Studio/Azgaar `.map` round-trip and upstream pack mutation
- Automated village, fortress, forest, mountain and coastline fixtures beyond the Azgaar layer presence checks

