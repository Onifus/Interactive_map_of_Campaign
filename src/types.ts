export type MapLevel = "world" | "region" | "location";
export type ToolId = "select" | "forest" | "road" | "marker" | "label";
export type LayerId =
  | "terrain"
  | "states"
  | "routes"
  | "places"
  | "labels"
  | "notes";
export type Mode = "GM" | "Player";
export type MapStyle = "ink" | "parchment";
export type MapEngine = "azgaar" | "studio";

export interface Point {
  x: number;
  y: number;
}

export interface TerrainMountainRange {
  id: string;
  name: string;
  ridge: Point[];
  breadth: number;
  elevation: number;
}

export interface TerrainGeometry {
  coastline: Point[];
  islands: Point[][];
  mountainRanges: TerrainMountainRange[];
}

export interface Route {
  id: string;
  name: string;
  kind: "trade" | "road" | "river" | "custom";
  points: Point[];
}

export interface ForestPatch {
  id: string;
  name: string;
  points: Point[];
}

export interface Building {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: "inn" | "temple" | "market" | "house" | "keep";
}

export interface CustomBuilding extends Building {
  settlementId: string;
}

export interface Settlement {
  id: string;
  name: string;
  kind: "capital" | "city" | "village" | "fortress";
  region: string;
  x: number;
  y: number;
  population: number;
  description: string;
  buildings: Building[];
}

export interface WorldMarker {
  id: string;
  label: string;
  kind: "ruin" | "cave" | "landmark" | "label";
  x: number;
  y: number;
}

export interface WorldData {
  schemaVersion: 2;
  name: string;
  seed: number;
  updatedAt: number;
  terrain: TerrainGeometry;
  settlements: Settlement[];
  customBuildings: CustomBuilding[];
  routes: Route[];
  forests: ForestPatch[];
  markers: WorldMarker[];
  layers: Record<LayerId, boolean>;
}
