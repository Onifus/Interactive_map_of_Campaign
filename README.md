# Fantasy World Studio

Fantasy World Studio is a map-first editor for building and exploring a layered fantasy world. The default map core is an embedded Azgaar Fantasy Map Generator v1.162.0 runtime with real heightmap, coastline, hydrology, biomes, settlements, routes and SVG rendering. The previous Studio renderer remains available as a reversible fallback.

## Run locally

PowerShell:

    npm install
    npm run dev

Or double-click `spustit-fantasy-world-studio.bat` on Windows.

For a production build:

    npm run build

## Current interaction path

1. Use the embedded Azgaar editor as the default map core; its own options, generation, geographic layers, zoom and editing controls are live.
2. Switch to `Studio shell` to inspect the existing local-first React editor and its project JSON workflow.
3. Use the Azgaar `Save` / `Load` controls for its `.map` format; the shared Studio/Azgaar data bridge is planned, not claimed complete.

The map uses a stable 1200 x 800 world coordinate system. Viewport zoom and panning are presentation state; world objects remain in world coordinates.

