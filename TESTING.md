# Testing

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
- Playwright Azgaar vertical slice — passed: actual generated heightmap, coastline, rivers, biomes, states, routes, settlements and relief; six zoom screenshots, zoom-out, neighbor pan, marker edit, browser-storage save, reload and different-seed generation. Evidence: `azgaar-engine-evidence-2/` outside the repository.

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
- .map compatibility and GeoJSON export
- Shared Studio/Azgaar `.map` compatibility and GeoJSON export
- Automated village, fortress, forest, mountain and coastline fixtures beyond the Azgaar layer presence checks

