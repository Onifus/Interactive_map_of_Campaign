import { hashSeed, seededRandom } from "./prng";
import type { AzgaarPoint, AzgaarRoute, AzgaarSettlement } from "./azgaar/types";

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
  buildings: LocalBuilding[];
  gardens: AzgaarPoint[][];
  fields: AzgaarPoint[][];
  wall: AzgaarPoint[] | null;
  gates: AzgaarPoint[];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function distance(a: AzgaarPoint, b: AzgaarPoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function nearestPoint(point: AzgaarPoint, routes: AzgaarRoute[]): AzgaarPoint | null {
  let closest: AzgaarPoint | null = null;
  let closestDistance = Infinity;
  for (const route of routes) {
    for (const candidate of route.points) {
      const currentDistance = distance(point, candidate);
      if (currentDistance < closestDistance) {
        closest = candidate;
        closestDistance = currentDistance;
      }
    }
  }
  return closestDistance < 240 ? closest : null;
}

function line(start: AzgaarPoint, end: AzgaarPoint, bend: number, random: () => number): AzgaarPoint[] {
  const normal = { x: -(end.y - start.y), y: end.x - start.x };
  const length = Math.max(1, Math.hypot(normal.x, normal.y));
  const midpoint = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
  return [
    start,
    { x: start.x * 0.6 + midpoint.x * 0.4 + (normal.x / length) * bend * (0.5 + random()), y: start.y * 0.6 + midpoint.y * 0.4 + (normal.y / length) * bend * (0.5 + random()) },
    { x: midpoint.x + (normal.x / length) * bend * (random() - 0.5), y: midpoint.y + (normal.y / length) * bend * (random() - 0.5) },
    { x: end.x * 0.6 + midpoint.x * 0.4 + (normal.x / length) * bend * (0.5 + random()), y: end.y * 0.6 + midpoint.y * 0.4 + (normal.y / length) * bend * (0.5 + random()) },
    end,
  ];
}

function polygon(center: AzgaarPoint, radiusX: number, radiusY: number, count: number, random: () => number): AzgaarPoint[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count;
    const wobble = 0.84 + random() * 0.26;
    return { x: center.x + Math.cos(angle) * radiusX * wobble, y: center.y + Math.sin(angle) * radiusY * wobble };
  });
}

export function makeSettlementDetail(settlement: AzgaarSettlement, seed: number, routes: AzgaarRoute[]): SettlementDetail {
  const random = seededRandom(hashSeed(`${seed}:${settlement.id}:organic-settlement`));
  const populationFactor = Math.sqrt(Math.max(1, settlement.population));
  const baseRadius = settlement.capital ? 38 : settlement.group === "city" ? 30 : settlement.group === "town" ? 22 : 14;
  const radius = clamp(baseRadius + populationFactor * 0.85, 15, settlement.capital ? 64 : 48);
  const center = { x: settlement.x, y: settlement.y };
  const boundary = polygon(center, radius, radius * 0.72, 18, random);
  const primaryRoads: AzgaarPoint[][] = [];
  const secondaryRoads: AzgaarPoint[][] = [];
  const axis = random() * Math.PI * 0.18 - Math.PI * 0.09;
  const rotate = (point: AzgaarPoint): AzgaarPoint => ({
    x: center.x + point.x * Math.cos(axis) - point.y * Math.sin(axis),
    y: center.y + point.x * Math.sin(axis) + point.y * Math.cos(axis),
  });
  const rotatedLine = (start: AzgaarPoint, end: AzgaarPoint, bend: number): AzgaarPoint[] => line(rotate(start), rotate(end), bend, random);

  primaryRoads.push(rotatedLine({ x: -radius * 1.15, y: -radius * 0.18 }, { x: radius * 1.2, y: radius * 0.22 }, radius * 0.24));
  primaryRoads.push(rotatedLine({ x: -radius * 0.14, y: -radius * 0.92 }, { x: radius * 0.2, y: radius * 0.98 }, radius * 0.22));
  if (settlement.group !== "village") primaryRoads.push(rotatedLine({ x: -radius * 0.78, y: radius * 0.54 }, { x: radius * 0.84, y: -radius * 0.48 }, radius * 0.18));

  const streetRows = settlement.group === "village" ? 3 : settlement.capital ? 7 : 5;
  for (let index = 0; index < streetRows; index += 1) {
    const offset = (index - (streetRows - 1) / 2) * radius * 0.22;
    secondaryRoads.push(rotatedLine({ x: -radius * 0.82, y: offset }, { x: radius * 0.82, y: offset + (random() - 0.5) * radius * 0.16 }, radius * 0.08));
  }
  const streetColumns = settlement.group === "village" ? 2 : settlement.capital ? 5 : 4;
  for (let index = 0; index < streetColumns; index += 1) {
    const offset = (index - (streetColumns - 1) / 2) * radius * 0.3;
    secondaryRoads.push(rotatedLine({ x: offset, y: -radius * 0.64 }, { x: offset + (random() - 0.5) * radius * 0.18, y: radius * 0.66 }, radius * 0.06));
  }
  const arrival = nearestPoint(center, routes);
  if (arrival) primaryRoads.push(line(arrival, center, radius * 0.25, random));

  const blocks: AzgaarPoint[][] = [];
  const buildings: LocalBuilding[] = [];
  const gardens: AzgaarPoint[][] = [];
  const fields: AzgaarPoint[][] = [];
  // Keep the capital readable at deep zoom. A dense 7×8×4 layout created
  // hundreds of SVG roofs that looked noisy and made the settled frame hitch.
  const rows = settlement.capital ? 6 : settlement.group === "city" ? 5 : 3;
  const columns = settlement.capital ? 7 : settlement.group === "city" ? 6 : 4;
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = (column - (columns - 1) / 2) * radius * 0.2 + (random() - 0.5) * radius * 0.08;
      const y = (row - (rows - 1) / 2) * radius * 0.18 + (random() - 0.5) * radius * 0.08;
      const blockWidth = radius * (0.13 + random() * 0.05);
      const blockHeight = radius * (0.1 + random() * 0.04);
      const block = polygon(rotate({ x, y }), blockWidth, blockHeight, 4, random);
      blocks.push(block);
      const houses = settlement.capital ? 3 : settlement.group === "city" ? 3 : 2;
      for (let house = 0; house < houses; house += 1) {
        const buildingWidth = Math.max(1.7, radius * (0.035 + random() * 0.025));
        const buildingHeight = Math.max(1.4, radius * (0.026 + random() * 0.018));
        const local = rotate({ x: x + (random() - 0.5) * blockWidth, y: y + (random() - 0.5) * blockHeight });
        buildings.push({
          id: `${settlement.id}-building-${buildings.length + 1}`,
          name: `${settlement.name} building ${buildings.length + 1}`,
          x: local.x - buildingWidth / 2,
          y: local.y - buildingHeight / 2,
          width: buildingWidth,
          height: buildingHeight,
          rotation: (random() - 0.5) * 22,
          kind: buildings.length === 0 && settlement.capital ? "keep" : house === 0 && random() > 0.86 ? "market" : random() > 0.92 ? "temple" : "house",
        });
      }
    }
  }

  const outer = radius * 1.55;
  for (let index = 0; index < 3; index += 1) {
    const field = polygon({ x: center.x + (random() - 0.5) * outer * 2.2, y: center.y + (random() - 0.5) * outer * 1.45 }, outer * (0.32 + random() * 0.18), outer * 0.24, 6, random);
    fields.push(field);
  }
  for (let index = 0; index < Math.max(2, Math.floor(radius / 12)); index += 1) {
    gardens.push(polygon({ x: center.x + (random() - 0.5) * radius * 1.5, y: center.y + (random() - 0.5) * radius }, radius * 0.12, radius * 0.07, 6, random));
  }
  const wall = settlement.capital || settlement.group === "city" ? polygon(center, radius * 1.06, radius * 0.79, 18, random) : null;
  const gates = wall ? [wall[0], wall[Math.floor(wall.length / 2)], wall[Math.floor(wall.length * 0.75)]] : [];
  return { radius, boundary, primaryRoads, secondaryRoads, blocks, buildings, gardens, fields, wall, gates };
}

