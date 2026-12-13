import type { WorldData } from "./types";
import { generateTerrain } from "./map-engine/worldGenerator";

const buildings = [
  { id: "aurelia-keep", name: "Citadel of Aurelia", x: 522, y: 328, width: 20, height: 18, kind: "keep" as const },
  { id: "aurelia-market", name: "Copper Market", x: 554, y: 350, width: 24, height: 14, kind: "market" as const },
  { id: "aurelia-inn", name: "The Golden Dragon", x: 505, y: 362, width: 18, height: 13, kind: "inn" as const },
];

export const initialWorld: WorldData = {
  schemaVersion: 2,
  name: "Aurelia",
  seed: 1853419995,
  updatedAt: Date.now(),
  terrain: generateTerrain(1853419995),
  settlements: [
    {
      id: "aurelia",
      name: "Aurelia",
      kind: "capital",
      region: "The Crownlands",
      x: 532,
      y: 342,
      population: 28400,
      description: "A river capital built around the old star-fort. Its copper roofs catch the first light from the eastern sea.",
      buildings,
    },
    {
      id: "thornmere",
      name: "Thornmere",
      kind: "city",
      region: "The Crownlands",
      x: 768,
      y: 230,
      population: 11800,
      description: "A market city where the northern road meets the reedlands.",
      buildings: [],
    },
    {
      id: "dawnwatch",
      name: "Dawnwatch",
      kind: "fortress",
      region: "Northreach",
      x: 220,
      y: 186,
      population: 2200,
      description: "A cliffside watch-fort guarding the pass into the old kingdoms.",
      buildings: [],
    },
    {
      id: "blackglass",
      name: "Blackglass",
      kind: "village",
      region: "Ashen Vale",
      x: 312,
      y: 592,
      population: 640,
      description: "A quiet settlement on the edge of a cooled volcanic field.",
      buildings: [],
    },
    {
      id: "silverharbor",
      name: "Silverharbor",
      kind: "city",
      region: "Salt Coast",
      x: 1015,
      y: 166,
      population: 15400,
      description: "A salt-stained port with warehouses cut into the sea cliffs.",
      buildings: [],
    },
    {
      id: "highpass",
      name: "Highpass",
      kind: "village",
      region: "Northreach",
      x: 126,
      y: 442,
      population: 420,
      description: "A waystation under the blue pines.",
      buildings: [],
    },
  ],
  customBuildings: [],
  routes: [
    { id: "crown-road", name: "Crown Road", kind: "trade", points: [{ x: 532, y: 342 }, { x: 650, y: 300 }, { x: 768, y: 230 }, { x: 1015, y: 166 }] },
    { id: "north-road", name: "Northwatch Road", kind: "road", points: [{ x: 220, y: 186 }, { x: 380, y: 240 }, { x: 532, y: 342 }] },
    { id: "ash-road", name: "Ash Road", kind: "road", points: [{ x: 532, y: 342 }, { x: 420, y: 470 }, { x: 312, y: 592 }] },
    { id: "auric-river", name: "Auric River", kind: "river", points: [{ x: 820, y: 50 }, { x: 760, y: 170 }, { x: 610, y: 260 }, { x: 532, y: 342 }, { x: 510, y: 490 }, { x: 470, y: 760 }] },
  ],
  forests: [
    { id: "blue-pines", name: "The Blue Pines", points: [{ x: 80, y: 90 }, { x: 240, y: 72 }, { x: 356, y: 138 }, { x: 320, y: 262 }, { x: 178, y: 280 }, { x: 92, y: 206 }] },
    { id: "greenbelt", name: "Aurelian Greenbelt", points: [{ x: 640, y: 390 }, { x: 820, y: 354 }, { x: 952, y: 446 }, { x: 882, y: 565 }, { x: 682, y: 538 }, { x: 590, y: 458 }] },
    { id: "ashwood", name: "Ashwood", points: [{ x: 100, y: 550 }, { x: 228, y: 510 }, { x: 366, y: 584 }, { x: 332, y: 720 }, { x: 158, y: 744 }, { x: 74, y: 640 }] },
  ],
  markers: [
    { id: "old-stones", label: "The Old Stones", kind: "ruin", x: 414, y: 134 },
    { id: "moon-cave", label: "Moon Cave", kind: "cave", x: 904, y: 310 },
    { id: "starfall", label: "Starfall Basin", kind: "landmark", x: 168, y: 658 },
  ],
  layers: {
    terrain: true,
    states: true,
    routes: true,
    places: true,
    labels: true,
    notes: true,
  },
};

export const layerLabels: Array<{ id: keyof WorldData["layers"]; label: string; note: string }> = [
  { id: "terrain", label: "Terrain", note: "Coastlines, relief and water" },
  { id: "states", label: "States", note: "Political regions and borders" },
  { id: "routes", label: "Routes", note: "Roads, trade routes and rivers" },
  { id: "places", label: "Places", note: "Settlements and points of interest" },
  { id: "labels", label: "Labels", note: "Names and region callouts" },
  { id: "notes", label: "Notes", note: "GM-only marks and annotations" },
];

export function createNewWorld(): WorldData {
  const nextSeed = Math.floor(Math.random() * 2_000_000_000);
  return {
    ...initialWorld,
    name: "Untitled Atlas",
    seed: nextSeed,
    updatedAt: Date.now(),
    settlements: initialWorld.settlements.map((settlement, index) => ({
      ...settlement,
      name: index === 0 ? "New Capital" : settlement.name,
      buildings: settlement.buildings.map((building) => ({ ...building })),
    })),
    routes: initialWorld.routes.map((route) => ({ ...route, points: route.points.map((point) => ({ ...point })) })),
    forests: initialWorld.forests.map((forest) => ({ ...forest, points: forest.points.map((point) => ({ ...point })) })),
    markers: initialWorld.markers.map((marker) => ({ ...marker })),
    layers: { ...initialWorld.layers },
  };
}
