import { hashSeed, seededRandom } from "./prng";
import type { AzgaarCell, AzgaarPoint, AzgaarRiver, AzgaarRoute, AzgaarSettlement, AzgaarPhysicalMetrics } from "./azgaar/types";

export interface LocalBuilding {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  kind: "house" | "market" | "temple" | "keep" | "warehouse";
}

export interface SettlementDetail {
  radius: number;
  boundary: AzgaarPoint[];
  primaryRoads: AzgaarPoint[][];
  secondaryRoads: AzgaarPoint[][];
  blocks: AzgaarPoint[][];
  parcels: AzgaarPoint[][];
  buildings: LocalBuilding[];
  gardens: AzgaarPoint[][];
  fields: AzgaarPoint[][];
  wall: AzgaarPoint[] | null;
  gates: AzgaarPoint[];
}

export interface SettlementGenerationContext {
  cells: AzgaarCell[];
  rivers: AzgaarRiver[];
  routes: AzgaarRoute[];
  metrics: AzgaarPhysicalMetrics;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function distance(a: AzgaarPoint, b: AzgaarPoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function nearestPoint(point: AzgaarPoint, paths: Array<{ points: AzgaarPoint[] }>, maxDistance = 40): AzgaarPoint | null {
  let closest: AzgaarPoint | null = null;
  let closestDistance = Infinity;
  for (const path of paths) {
    for (const candidate of path.points) {
      const currentDistance = distance(point, candidate);
      if (currentDistance < closestDistance) {
        closest = candidate;
        closestDistance = currentDistance;
      }
    }
  }
  return closestDistance < maxDistance ? closest : null;
}

function line(start: AzgaarPoint, end: AzgaarPoint, bend: number, random: () => number): AzgaarPoint[] {
  const normal = { x: -(end.y - start.y), y: end.x - start.x };
  const length = Math.max(1, Math.hypot(normal.x, normal.y));
  const midpoint = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
  return [
    start,
    { x: start.x * 0.62 + midpoint.x * 0.38 + (normal.x / length) * bend * (0.5 + random()), y: start.y * 0.62 + midpoint.y * 0.38 + (normal.y / length) * bend * (0.5 + random()) },
    { x: midpoint.x + (normal.x / length) * bend * (random() - 0.5), y: midpoint.y + (normal.y / length) * bend * (random() - 0.5) },
    { x: end.x * 0.62 + midpoint.x * 0.38 + (normal.x / length) * bend * (0.5 + random()), y: end.y * 0.62 + midpoint.y * 0.38 + (normal.y / length) * bend * (0.5 + random()) },
    end,
  ];
}

function polygon(center: AzgaarPoint, radiusX: number, radiusY: number, count: number, random: () => number, rotation = 0): AzgaarPoint[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = rotation + (Math.PI * 2 * index) / count;
    const wobble = 0.84 + random() * 0.26;
    return { x: center.x + Math.cos(angle) * radiusX * wobble, y: center.y + Math.sin(angle) * radiusY * wobble };
  });
}

function rotateAround(center: AzgaarPoint, point: AzgaarPoint, angle: number): AzgaarPoint {
  const x = point.x - center.x;
  const y = point.y - center.y;
  return { x: center.x + x * Math.cos(angle) - y * Math.sin(angle), y: center.y + x * Math.sin(angle) + y * Math.cos(angle) };
}

function rectangle(center: AzgaarPoint, width: number, height: number, rotation: number): AzgaarPoint[] {
  const corners = [
    { x: center.x - width / 2, y: center.y - height / 2 },
    { x: center.x + width / 2, y: center.y - height / 2 },
    { x: center.x + width / 2, y: center.y + height / 2 },
    { x: center.x - width / 2, y: center.y + height / 2 },
  ];
  return corners.map((corner) => rotateAround(center, corner, rotation));
}

function overlaps(a: LocalBuilding, b: LocalBuilding): boolean {
  const gap = 0.002;
  return a.x - gap < b.x + b.width && a.x + a.width + gap > b.x && a.y - gap < b.y + b.height && a.y + a.height + gap > b.y;
}

function isInsideSettlement(point: AzgaarPoint, center: AzgaarPoint, radius: number): boolean {
  return Math.hypot((point.x - center.x) / radius, (point.y - center.y) / (radius * 0.72)) < 0.94;
}

function desiredBuildingCount(settlement: AzgaarSettlement): number {
  const population = Math.max(0.1, settlement.population);
  if (settlement.group === "village") return clamp(Math.round(12 + Math.sqrt(population) * 8), 12, 36);
  if (settlement.group === "town") return clamp(Math.round(24 + Math.sqrt(population) * 14), 24, 96);
  const typeFactor = settlement.capital ? 7.5 : settlement.group === "city" ? 5.2 : settlement.group === "fort" ? 2.8 : 1.8;
  return clamp(Math.round(Math.pow(population, 0.74) * typeFactor), 12, 360);
}

function makeGenerationRadius(settlement: AzgaarSettlement, metrics: AzgaarPhysicalMetrics): number {
  const population = Math.sqrt(Math.max(0.1, settlement.population));
  const radiusMeters = settlement.capital
    ? 5200
    : settlement.group === "city"
      ? 3200
      : settlement.group === "town"
        ? 900 + population * 280
        : settlement.group === "village"
          ? 340 + population * 180
          : settlement.group === "fort"
            ? 1100
            : 620;
  const minimum = settlement.group === "village" ? 0.3 : settlement.group === "town" ? 0.24 : 0.4;
  const maximum = settlement.capital ? 80 : settlement.group === "city" ? 48 : settlement.group === "town" ? 16 : settlement.group === "village" ? 0.75 : 18;
  return clamp(radiusMeters / Math.max(1, metrics.metersPerWorldUnit), minimum, maximum);
}

export function makeSettlementDetail(settlement: AzgaarSettlement, seed: number, context: SettlementGenerationContext): SettlementDetail {
  const random = seededRandom(hashSeed(`${seed}:${settlement.id}:${context.metrics.generatorVersion}:organic-settlement`));
  const terrain = context.cells.find((cell) => cell.index === settlement.cell);
  const center = { x: settlement.x, y: settlement.y };
  const radius = makeGenerationRadius(settlement, context.metrics);
  const boundary = polygon(center, radius, radius * 0.72, 18, random, random() * Math.PI);
  const primaryRoads: AzgaarPoint[][] = [];
  const secondaryRoads: AzgaarPoint[][] = [];
  const axis = random() * Math.PI * 0.18 - Math.PI * 0.09 + ((terrain?.height ?? 50) - 50) * 0.002;
  const village = settlement.group === "village";
  const town = settlement.group === "town";
  const arrivalDistance = village ? radius * 3.2 : town ? radius * 5 : 40;
  const arrival = nearestPoint(center, context.routes, arrivalDistance);
  const riverArrival = nearestPoint(center, context.rivers, arrivalDistance);

  if (arrival) primaryRoads.push(line(arrival, center, radius * 0.18, random));
  if (riverArrival && distance(center, riverArrival) > radius * 0.35 && !village) primaryRoads.push(line(riverArrival, center, radius * 0.2, random));
  const arterialCount = settlement.capital ? 5 : settlement.group === "city" ? 4 : town ? 2 : village ? 0 : 2;
  for (let index = 0; index < arterialCount; index += 1) {
    const angle = axis + (Math.PI * 2 * index) / arterialCount + (random() - 0.5) * 0.28;
    const edge = { x: center.x + Math.cos(angle) * radius * (0.92 + random() * 0.15), y: center.y + Math.sin(angle) * radius * 0.66 * (0.92 + random() * 0.15) };
    primaryRoads.push(line(center, edge, radius * (0.16 + random() * 0.12), random));
  }

  const buildingTarget = desiredBuildingCount(settlement);
  const blockCount = village
    ? clamp(Math.ceil(buildingTarget / 3.5), 4, 8)
    : clamp(Math.ceil(buildingTarget / (settlement.capital ? 5.5 : 4.2)), 5, 80);
  const blockCenters: AzgaarPoint[] = [];
  const blocks: AzgaarPoint[][] = [];
  const parcels: AzgaarPoint[][] = [];
  let blockAttempts = 0;
  while (blockCenters.length < blockCount && blockAttempts < blockCount * 12) {
    blockAttempts += 1;
    const angle = random() * Math.PI * 2;
    const distanceFromCenter = Math.sqrt(random()) * radius * (village ? 0.58 : 0.78);
    const candidate = blockCenters.length === 0
      ? center
      : { x: center.x + Math.cos(angle) * distanceFromCenter, y: center.y + Math.sin(angle) * distanceFromCenter * 0.68 };
    if (!isInsideSettlement(candidate, center, radius) || blockCenters.some((block) => distance(block, candidate) < radius * 0.18)) continue;
    blockCenters.push(candidate);
    const blockWidth = radius * (village ? 0.26 + random() * 0.1 : 0.18 + random() * 0.1);
    const blockHeight = radius * (village ? 0.18 + random() * 0.08 : 0.11 + random() * 0.08);
    const blockRotation = axis + (random() - 0.5) * 0.9;
    blocks.push(polygon(candidate, blockWidth, blockHeight, 5 + Math.floor(random() * 2), random, blockRotation));
    const parcelCount = 2 + Math.floor(random() * 3);
    for (let parcelIndex = 0; parcelIndex < parcelCount; parcelIndex += 1) {
      const parcelCenter = { x: candidate.x + (random() - 0.5) * blockWidth, y: candidate.y + (random() - 0.5) * blockHeight };
      parcels.push(rectangle(parcelCenter, blockWidth * (0.28 + random() * 0.18), blockHeight * (0.52 + random() * 0.24), blockRotation + (random() - 0.5) * 0.18));
    }
  }

  if (village) {
    const ring = Array.from({ length: 10 }, (_, index) => {
      const angle = axis + (Math.PI * 2 * index) / 10;
      return { x: center.x + Math.cos(angle) * radius * 0.48, y: center.y + Math.sin(angle) * radius * 0.36 };
    });
    secondaryRoads.push([...ring, ring[0]]);
    blockCenters.slice(1, 5).forEach((block) => secondaryRoads.push(line(center, block, radius * 0.035, random)));
  } else {
    for (let index = 0; index < blockCenters.length; index += 1) {
      const start = blockCenters[index];
      const target = blockCenters[Math.floor(random() * blockCenters.length)] ?? center;
      if (distance(start, target) > radius * 0.12) secondaryRoads.push(line(start, target, radius * 0.06, random));
      if (random() > 0.28) {
        const angle = random() * Math.PI * 2;
        const edge = { x: center.x + Math.cos(angle) * radius * 0.86, y: center.y + Math.sin(angle) * radius * 0.62 };
        secondaryRoads.push(line(start, edge, radius * 0.04, random));
      }
    }
  }

  const buildings: LocalBuilding[] = [];
  const perBlock = Math.max(1, Math.ceil(buildingTarget / Math.max(1, blockCenters.length)));
  for (let blockIndex = 0; blockIndex < blockCenters.length && buildings.length < buildingTarget; blockIndex += 1) {
    const blockCenter = blockCenters[blockIndex];
    const localTarget = Math.max(1, Math.round(perBlock * (0.72 + random() * 0.56)));
    let attempts = 0;
    while (attempts < localTarget * 14 && buildings.length < buildingTarget) {
      attempts += 1;
      const footprintMeters = settlement.capital && buildings.length === 0 ? 58 : village ? 18 + random() * 22 : 12 + random() * 22;
      const depthMeters = settlement.capital && buildings.length === 0 ? 44 : village ? 10 + random() * 15 : 9 + random() * 17;
      const width = footprintMeters / context.metrics.metersPerWorldUnit;
      const height = depthMeters / context.metrics.metersPerWorldUnit;
      const point = { x: blockCenter.x + (random() - 0.5) * radius * 0.16, y: blockCenter.y + (random() - 0.5) * radius * 0.1 };
      const building: LocalBuilding = {
        id: `${settlement.id}-building-${buildings.length + 1}`,
        name: `${settlement.name} building ${buildings.length + 1}`,
        x: point.x - width / 2,
        y: point.y - height / 2,
        width,
        height,
        rotation: (random() - 0.5) * 28,
        kind: buildings.length === 0 && settlement.capital ? "keep" : village && buildings.length === 0 ? "market" : random() > 0.94 ? "market" : random() > 0.965 ? "temple" : random() > 0.9 ? "warehouse" : "house",
      };
      if (!isInsideSettlement(point, center, radius) || buildings.some((existing) => overlaps(existing, building))) continue;
      buildings.push(building);
    }
  }

  const fields: AzgaarPoint[][] = [];
  const gardens: AzgaarPoint[][] = [];
  const outer = radius * 1.55;
  const fieldCount = Math.max(2, Math.round(buildingTarget / 45));
  for (let index = 0; index < fieldCount; index += 1) {
    fields.push(polygon({ x: center.x + (random() - 0.5) * outer * 2.2, y: center.y + (random() - 0.5) * outer * 1.45 }, outer * (0.2 + random() * 0.16), outer * 0.22, 6, random, axis));
  }
  for (let index = 0; index < (village ? 5 : Math.max(2, Math.floor(radius / 4))); index += 1) {
    gardens.push(polygon({ x: center.x + (random() - 0.5) * radius * 1.5, y: center.y + (random() - 0.5) * radius }, radius * 0.08, radius * 0.05, 6, random, axis));
  }
  const wall = settlement.capital || settlement.group === "city" ? polygon(center, radius * 1.04, radius * 0.78, 18, random, axis) : null;
  const gates = wall ? [wall[0], wall[Math.floor(wall.length / 2)], wall[Math.floor(wall.length * 0.75)]] : [];
  return { radius, boundary, primaryRoads, secondaryRoads, blocks, parcels, buildings, gardens, fields, wall, gates };
}

