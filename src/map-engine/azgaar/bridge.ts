import type {
  AzgaarCell,
  AzgaarBiome,
  AzgaarFeature,
  AzgaarPoint,
  AzgaarRiver,
  AzgaarRoute,
  AzgaarSettlement,
  AzgaarSnapshot,
  AzgaarState,
  AzgaarPhysicalMetrics,
} from "./types";

type UnknownRecord = Record<string, unknown>;

interface AzgaarPackLike extends UnknownRecord {
  cells?: UnknownRecord;
  vertices?: UnknownRecord;
  features?: unknown[];
  biomes?: unknown[];
  rivers?: unknown[];
  routes?: unknown[];
  burgs?: unknown[];
  states?: unknown[];
}

interface AzgaarRuntimeLike {
  pack?: AzgaarPackLike;
  options?: UnknownRecord;
}

type AzgaarWindow = Window & { FMG?: AzgaarRuntimeLike };

function arrayValue(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (ArrayBuffer.isView(value)) return Array.from(value as unknown as ArrayLike<unknown>);
  return [];
}

function recordValue(value: unknown): UnknownRecord {
  return value && typeof value === "object" ? value as UnknownRecord : {};
}

function numberValue(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function stringValue(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function pointValue(value: unknown): AzgaarPoint | null {
  if (!Array.isArray(value) || value.length < 2) return null;
  const x = numberValue(value[0], Number.NaN);
  const y = numberValue(value[1], Number.NaN);
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

function numberArray(value: unknown): number[] {
  return arrayValue(value).map((item) => numberValue(item, -1)).filter((item) => item >= 0);
}

function colorValue(value: unknown, fallback: string): string {
  return typeof value === "string" && value.length > 0 ? value : fallback;
}

function mapSize(runtime: AzgaarRuntimeLike, vertices: AzgaarPoint[]): { width: number; height: number } {
  const options = recordValue(runtime.options);
  const map = recordValue(options.map);
  const width = numberValue(map.width, Math.max(...vertices.map((point) => point.x), 1000));
  const height = numberValue(map.height, Math.max(...vertices.map((point) => point.y), 1000));
  return { width, height };
}

export function extractAzgaarSnapshot(source: HTMLIFrameElement | Window): AzgaarSnapshot | null {
  const runtime = ("contentWindow" in source ? source.contentWindow : source) as AzgaarWindow | null;
  const fmg = runtime?.FMG;
  if (!fmg?.pack?.cells || !fmg.pack.vertices) return null;
  const pack = fmg.pack;

  const cells = recordValue(pack.cells);
  const vertices = recordValue(pack.vertices);
  const vertexPoints = arrayValue(vertices.p).map(pointValue);
  const centers = arrayValue(cells.p).map(pointValue);
  const cellVertices = arrayValue(cells.v);
  const heights = arrayValue(cells.h);
  const biomeIds = arrayValue(cells.biome);
  const featuresRaw = arrayValue(pack.features);
  const features: AzgaarFeature[] = featuresRaw.map((item, index) => {
    const feature = recordValue(item);
    return {
      id: `feature-${numberValue(feature.i, index)}`,
      index,
      type: stringValue(feature.type, "land"),
      subtype: stringValue(feature.subtype),
      name: stringValue(feature.name),
      cells: numberArray(feature.cells),
    };
  });
  const biomes: AzgaarBiome[] = arrayValue(pack.biomes).map((item, index) => {
    const biome = recordValue(item);
    return {
      id: `biome-${numberValue(biome.i, index)}`,
      index: numberValue(biome.i, index),
      name: stringValue(biome.name, `Biome ${index}`),
      color: colorValue(biome.color, "#9b8b68"),
    };
  });
  const biomeByIndex = new Map(biomes.map((biome) => [biome.index, biome]));
  const cellFeatureIds = arrayValue(cells.f);
  const cellRivers = arrayValue(cells.r);
  const cellBurgs = arrayValue(cells.burg);
  const cellStates = arrayValue(cells.state);
  const cellPolygons: AzgaarCell[] = [];
  const waterFeatures = new Set(features.filter((feature) => feature.type === "ocean" || feature.type === "lake" || feature.subtype === "freshwater" || feature.subtype === "salt").map((feature) => feature.index));

  for (let index = 0; index < centers.length; index += 1) {
    const center = centers[index];
    if (!center) continue;
    const polygon = numberArray(cellVertices[index]).map((vertexIndex) => vertexPoints[vertexIndex]).filter((point): point is AzgaarPoint => Boolean(point));
    if (polygon.length < 3) continue;
    const featureId = numberValue(cellFeatureIds[index], 0);
    const height = numberValue(heights[index]);
    cellPolygons.push({
      id: `cell-${index}`,
      index,
      center,
      polygon,
      height,
      biome: numberValue(biomeIds[index], 0),
      biomeName: biomeByIndex.get(numberValue(biomeIds[index], 0))?.name ?? "Unknown biome",
      feature: featureId,
      river: numberValue(cellRivers[index], 0),
      burg: numberValue(cellBurgs[index], 0),
      state: numberValue(cellStates[index], 0),
      water: waterFeatures.has(featureId) || height < 20,
    });
  }

  const pointForCell = (cellIndex: number): AzgaarPoint | null => centers[cellIndex] ?? null;
  const rivers: AzgaarRiver[] = arrayValue(pack.rivers).map((item, index) => {
    const river = recordValue(item);
    const riverCells = numberArray(river.cells);
    const rawPoints = arrayValue(river.points).map((point) => Array.isArray(point) ? pointValue(point) : null).filter((point): point is AzgaarPoint => Boolean(point));
    return {
      id: `river-${numberValue(river.i, index)}`,
      index,
      name: stringValue(river.name, `River ${index + 1}`),
      width: numberValue(river.width, numberValue(river.widthFactor, 1)),
      cells: riverCells,
      points: rawPoints.length > 1 ? rawPoints : riverCells.map(pointForCell).filter((point): point is AzgaarPoint => Boolean(point)),
    };
  }).filter((river) => river.points.length > 1);

  const routes: AzgaarRoute[] = arrayValue(pack.routes).map((item, index) => {
    const route = recordValue(item);
    const points = arrayValue(route.points).map((point) => Array.isArray(point) ? pointValue(point) : null).filter((point): point is AzgaarPoint => Boolean(point));
    return { id: `route-${numberValue(route.i, index)}`, index, name: stringValue(route.name, `Road ${index + 1}`), group: stringValue(route.group, "roads"), points };
  }).filter((route) => route.points.length > 1);

  const settlements: AzgaarSettlement[] = arrayValue(pack.burgs).map((item, index) => {
    const burg = recordValue(item);
    const cell = numberValue(burg.cell, -1);
    const center = pointForCell(cell);
    return {
      id: `burg-${numberValue(burg.i, index)}`,
      index,
      name: stringValue(burg.name, `Settlement ${index + 1}`),
      x: numberValue(burg.x, center?.x ?? 0),
      y: numberValue(burg.y, center?.y ?? 0),
      cell,
      state: numberValue(burg.state, 0),
      population: numberValue(burg.population),
      capital: Boolean(burg.capital),
      group: stringValue(burg.group, "city"),
      type: stringValue(burg.type, "Settlement"),
      port: Boolean(burg.port),
    };
  }).filter((settlement) => settlement.index > 0 && settlement.name !== "Settlement 1" && Number.isFinite(settlement.x) && Number.isFinite(settlement.y));

  const states: AzgaarState[] = arrayValue(pack.states).map((item, index) => {
    const state = recordValue(item);
    return { id: `state-${numberValue(state.i, index)}`, index, name: stringValue(state.name, `Realm ${index + 1}`), color: colorValue(state.color, "#9b6b5b") };
  });
  const size = mapSize(fmg, vertexPoints.filter((point): point is AzgaarPoint => Boolean(point)));
  const seed = numberValue(recordValue(recordValue(fmg.options).generation).seed, numberValue(recordValue(fmg.options).seed, 0));
  const mapOptions = recordValue(recordValue(fmg.options).map);
  const worldWidthKm = Math.max(100, numberValue(mapOptions.physicalWidthKm, 5000));
  const metrics: AzgaarPhysicalMetrics = {
    worldWidthKm,
    worldHeightKm: worldWidthKm * size.height / Math.max(1, size.width),
    metersPerWorldUnit: worldWidthKm * 1000 / Math.max(1, size.width),
    generatorVersion: "azgaar-1.162.0",
  };
  return { version: "1.162.0", seed, width: size.width, height: size.height, cells: cellPolygons, features, rivers, routes, settlements, states, biomes, metrics, loadedAt: Date.now() };
}

export function snapshotDigest(snapshot: AzgaarSnapshot): string {
  const cells = snapshot.cells.length;
  const settlements = snapshot.settlements.map((settlement) => `${settlement.id}:${Math.round(settlement.x)}:${Math.round(settlement.y)}`).join("|");
  const rivers = snapshot.rivers.map((river) => `${river.id}:${river.points.length}`).join("|");
  return `${snapshot.seed}:${snapshot.width}x${snapshot.height}:${cells}:${settlements}:${rivers}`;
}

