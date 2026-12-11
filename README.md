# Fantasy World Studio

Fantasy World Studio is a map-first editor for building and exploring a layered fantasy world. The current iteration is a local-first React/Vite application with a persistent world model, editable settlement profiles, map navigation, drawing tools and JSON project export/import.

## Run locally

PowerShell:

    npm install
    npm run dev

For a production build:

    npm run build

## Current interaction path

1. Select Aurelia on the map.
2. Edit its name or description in the inspector.
3. Use Forest brush, Draw route, Place marker or Add label in the left rail and click the map.
4. Double-click a settlement or use Open detail map.
5. Add editable local buildings.
6. Use undo/redo, change layers, search, switch GM/Player mode and export the project.
7. Refresh the page: the world is restored from local storage.

The map uses a stable 1200 x 800 world coordinate system. Viewport zoom and panning are presentation state; world objects remain in world coordinates.
