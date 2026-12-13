import type { Point, TerrainGeometry, TerrainMountainRange } from "../types";
import { fractalNoise, hashSeed, seededRandom } from "./prng";

export const WORLD_WIDTH = 1200;
export const WORLD_HEIGHT = 800;

function makeCoastline(seed: number): Point[] {
  const random = seededRandom(hashSeed(`${seed}:coastline`));
  const phaseA = random() * Math.PI * 2;
  const phaseB = random() * Math.PI * 2;
  const points: Point[] = [];
  const count = 72;
  for (let index = 0; index < count; index += 1) {
    const angle = (Math.PI * 2 * index) / count;
    const wave = 1 + 0.065 * Math.sin(angle * 3 + phaseA) + 0.04 * Math.sin(angle * 7 + phaseB);
    const localNoise = (fractalNoise(hashSeed(`${seed}:coast-noise`), Math.cos(angle) * 1.8 + 4, Math.sin(angle) * 1.8 + 4, 3) - 0.5) * 0.16;
    const radius = wave + localNoise;
    points.push({
      x: 600 + Math.cos(angle) * 516 * radius,
      y: 402 + Math.sin(angle) * 322 * radius,
    });
  }
  return points;
}

function makeIsland(seed: number, index: number): Point[] {
  const random = seededRandom(hashSeed(`${seed}:island:${index}`));
  const anchor = [
    { x: 1080, y: 112 },
    { x: 92, y: 676 },
    { x: 1090, y: 706 },
  ][index % 3];
  const centerX = anchor.x + (random() - 0.5) * 70;
  const centerY = anchor.y + (random() - 0.5) * 46;
  const radiusX = 18 + random() * 34;
  const radiusY = 12 + random() * 25;
  const points: Point[] = [];
  for (let pointIndex = 0; pointIndex < 12; pointIndex += 1) {
    const angle = (Math.PI * 2 * pointIndex) / 12;
    const wobble = 0.86 + random() * 0.24;
    points.push({
      x: centerX + Math.cos(angle) * radiusX * wobble,
      y: centerY + Math.sin(angle) * radiusY * wobble,
    });
  }
  return points;
}

function makeMountainRange(seed: number, index: number): TerrainMountainRange {
  const random = seededRandom(hashSeed(`${seed}:range:${index}`));
  const starts = [
    { x: 104, y: 282 },
    { x: 690, y: 166 },
    { x: 238, y: 588 },
    { x: 760, y: 610 },
  ];
  const ends = [
    { x: 504, y: 236 },
    { x: 1084, y: 290 },
    { x: 514, y: 492 },
    { x: 1080, y: 544 },
  ];
  const start = starts[index % starts.length];
  const end = ends[index % ends.length];
  const ridge: Point[] = [];
  const bend = (random() - 0.5) * 160;
  for (let pointIndex = 0; pointIndex < 11; pointIndex += 1) {
    const t = pointIndex / 10;
    const normalX = -(end.y - start.y);
    const normalY = end.x - start.x;
    const normalLength = Math.max(1, Math.hypot(normalX, normalY));
    const wave = Math.sin(t * Math.PI * 2.2 + random() * 1.4) * 18 + Math.sin(t * Math.PI * 5.4) * 8;
    ridge.push({
      x: start.x + (end.x - start.x) * t + (normalX / normalLength) * (bend * Math.sin(t * Math.PI) + wave),
      y: start.y + (end.y - start.y) * t + (normalY / normalLength) * (bend * Math.sin(t * Math.PI) + wave),
    });
  }
  return {
    id: `range-${index + 1}`,
    name: ["Northreach Spine", "Eastern Crown", "Ashen Foothills", "Silverback Range"][index % 4],
    ridge,
    breadth: 44 + random() * 22,
    elevation: 0.65 + random() * 0.3,
  };
}

export function generateTerrain(seed: number): TerrainGeometry {
  return {
    coastline: makeCoastline(seed),
    islands: [makeIsland(seed, 0), makeIsland(seed, 1), makeIsland(seed, 2)],
    mountainRanges: [0, 1, 2, 3].map((index) => makeMountainRange(seed, index)),
  };
}
