export interface AzgaarPoint {
  x: number;
  y: number;
}

export interface AzgaarCell {
  id: string;
  index: number;
  center: AzgaarPoint;
  polygon: AzgaarPoint[];
  height: number;
  biome: number;
  feature: number;
  river: number;
  burg: number;
  state: number;
  water: boolean;
}

export interface AzgaarFeature {
  id: string;
  index: number;
  type: string;
  subtype: string;
  name: string;
  cells: number[];
}

export interface AzgaarRiver {
  id: string;
  index: number;
  name: string;
  width: number;
  cells: number[];
  points: AzgaarPoint[];
}

export interface AzgaarRoute {
  id: string;
  index: number;
  name: string;
  group: string;
  points: AzgaarPoint[];
}

export interface AzgaarSettlement {
  id: string;
  index: number;
  name: string;
  x: number;
  y: number;
  cell: number;
  state: number;
  population: number;
  capital: boolean;
  group: string;
  type: string;
  port: boolean;
}

export interface AzgaarState {
  id: string;
  index: number;
  name: string;
  color: string;
}

export interface AzgaarSnapshot {
  version: string;
  seed: number;
  width: number;
  height: number;
  cells: AzgaarCell[];
  features: AzgaarFeature[];
  rivers: AzgaarRiver[];
  routes: AzgaarRoute[];
  settlements: AzgaarSettlement[];
  states: AzgaarState[];
  loadedAt: number;
}
