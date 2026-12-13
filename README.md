# Fantasy World Studio

Fantasy World Studio is a map-first editor for building and exploring a layered fantasy world. The default surface is a Studio-rendered physical atlas fed by an embedded Azgaar Fantasy Map Generator v1.162.0 data engine: real heightmap, coastline, hydrology, biomes, settlements and routes are read from `FMG.pack`. The previous Studio renderer remains available as a reversible fallback.

## Run locally

PowerShell:

    npm install
    npm run dev

Or double-click `spustit-fantasy-world-studio.bat` on Windows.

For a production build:

    npm run build

## Current interaction path

1. Use the default `Azgaar core` mode; the visible map is the Fantasy World Studio physical atlas and Azgaar runs behind it as the geographic data engine.
2. Roll the mouse wheel over a settlement to move continuously from atlas scale through roads, blocks and roofed buildings; no separate city page is opened.
3. Select a building at deep zoom to rename it or add a nearby building. Studio custom overrides persist in the project JSON and local storage.
4. Switch to `Studio shell` to inspect the reversible local-first fallback renderer and its project workflow.

The map uses a stable 1200 x 800 world coordinate system. Viewport zoom and panning are presentation state; world objects remain in world coordinates.
