import type { ForestPatch, MapStyle, Point, TerrainMountainRange, WorldData } from "../types";
import { fractalNoise, hashSeed, seededRandom } from "./prng";
import { WORLD_HEIGHT, WORLD_WIDTH } from "./worldGenerator";

export interface AtlasRenderOptions {
  canvas: HTMLCanvasElement;
  world: WorldData;
  styleMode: MapStyle;
  detailScale: number;
}

function polygonPath(context: CanvasRenderingContext2D, points: Point[]): void {
  if (points.length === 0) return;
  context.beginPath();
  context.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.closePath();
}

function pointInPolygon(point: Point, polygon: Point[]): boolean {
  let inside = false;
  for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index, index += 1) {
    const current = polygon[index];
    const prior = polygon[previous];
    const intersects = ((current.y > point.y) !== (prior.y > point.y))
      && point.x < ((prior.x - current.x) * (point.y - current.y)) / (prior.y - current.y) + current.x;
    if (intersects) inside = !inside;
  }
  return inside;
}

function drawWater(context: CanvasRenderingContext2D, parchment: boolean, seed: number): void {
  const gradient = context.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  gradient.addColorStop(0, parchment ? "#9baeb0" : "#365f69");
  gradient.addColorStop(0.52, parchment ? "#7f9b9f" : "#294e5a");
  gradient.addColorStop(1, parchment ? "#6e8992" : "#1d3c4a");
  context.fillStyle = gradient;
  context.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  const random = seededRandom(hashSeed(`${seed}:ocean`));
  context.save();
  context.lineWidth = 0.8;
  for (let row = 0; row < 31; row += 1) {
    const y = 16 + row * 28;
    context.beginPath();
    for (let x = -20; x <= WORLD_WIDTH + 20; x += 22) {
      const offset = Math.sin(x * 0.035 + row * 0.78) * 3.2;
      if (x === -20) context.moveTo(x, y + offset);
      else context.lineTo(x, y + offset);
    }
    context.strokeStyle = parchment ? "rgba(224, 222, 196, 0.15)" : `rgba(174, 202, 193, ${0.08 + random() * 0.08})`;
    context.stroke();
  }
  context.restore();
}

function drawTerrainTexture(context: CanvasRenderingContext2D, seed: number): void {
  const terrainSeed = hashSeed(`${seed}:elevation`);
  const gradient = context.createLinearGradient(120, 40, 1030, 760);
  gradient.addColorStop(0, "#ded0a5");
  gradient.addColorStop(0.58, "#cbb889");
  gradient.addColorStop(1, "#ae976f");
  context.fillStyle = gradient;
  context.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  for (let x = 0; x < WORLD_WIDTH; x += 16) {
    for (let y = 0; y < WORLD_HEIGHT; y += 16) {
      const value = fractalNoise(terrainSeed, x / 120, y / 120, 4);
      const warm = Math.round(132 + value * 58);
      const alpha = 0.035 + value * 0.045;
      context.fillStyle = `rgba(${warm}, ${Math.round(warm - 10)}, ${Math.round(warm - 43)}, ${alpha})`;
      context.fillRect(x, y, 17, 17);
    }
  }

  context.save();
  context.globalAlpha = 0.2;
  context.strokeStyle = "#8e7756";
  context.lineWidth = 1;
  for (let row = 0; row < 10; row += 1) {
    const y = 120 + row * 76;
    context.beginPath();
    context.moveTo(40, y);
    context.bezierCurveTo(240, y - 46, 360, y + 34, 570, y - 8);
    context.bezierCurveTo(760, y - 50, 900, y + 42, 1160, y - 16);
    context.stroke();
  }
  context.restore();
}

function drawIsland(context: CanvasRenderingContext2D, island: Point[]): void {
  polygonPath(context, island);
  context.fillStyle = "rgba(201, 185, 132, 0.9)";
  context.fill();
  context.strokeStyle = "rgba(113, 91, 67, 0.75)";
  context.lineWidth = 1.8;
  context.stroke();
  context.save();
  context.globalAlpha = 0.16;
  context.strokeStyle = "#6f8d78";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(island[0]?.x ?? 0, island[0]?.y ?? 0);
  island.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.stroke();
  context.restore();
}

function drawRidge(context: CanvasRenderingContext2D, range: TerrainMountainRange, detailScale: number): void {
  const ridge = range.ridge;
  if (ridge.length < 2) return;
  const upper: Point[] = [];
  const lower: Point[] = [];
  ridge.forEach((point, index) => {
    const previous = ridge[Math.max(0, index - 1)];
    const next = ridge[Math.min(ridge.length - 1, index + 1)];
    const dx = next.x - previous.x;
    const dy = next.y - previous.y;
    const length = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / length;
    const ny = dx / length;
    const depth = range.breadth * (0.72 + Math.sin(index * 1.7) * 0.14);
    upper.push({ x: point.x + nx * depth, y: point.y + ny * depth });
    lower.push({ x: point.x - nx * depth * 0.78, y: point.y - ny * depth * 0.78 });
  });

  context.save();
  context.globalAlpha = 0.28;
  polygonPath(context, [...upper, ...lower.reverse()]);
  context.fillStyle = "#60655d";
  context.fill();
  context.restore();

  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.globalAlpha = 0.44;
  context.strokeStyle = "#575b55";
  context.lineWidth = range.breadth * 0.42;
  context.beginPath();
  context.moveTo(ridge[0].x, ridge[0].y);
  ridge.slice(1).forEach((point) => context.lineTo(point.x, point.y));
  context.stroke();
  context.globalAlpha = 0.7;
  context.strokeStyle = "#e4d7b4";
  context.lineWidth = Math.max(1.2, range.breadth * 0.08);
  context.stroke();
  context.restore();

  context.save();
  context.globalAlpha = 0.42;
  context.strokeStyle = "#8f8b77";
  context.lineWidth = 1.1;
  for (let line = 0; line < 6; line += 1) {
    const offset = (line - 2.5) * range.breadth * 0.16;
    context.beginPath();
    ridge.forEach((point, index) => {
      const next = ridge[Math.min(ridge.length - 1, index + 1)];
      const dx = next.x - point.x;
      const dy = next.y - point.y;
      const length = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / length;
      const ny = dx / length;
      const x = point.x + nx * offset;
      const y = point.y + ny * offset;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();
  }
  if (detailScale > 1.25) {
    context.globalAlpha = 0.7;
    context.strokeStyle = "#6f7064";
    for (let index = 1; index < ridge.length - 1; index += 1) {
      const point = ridge[index];
      context.beginPath();
      context.moveTo(point.x - 12, point.y + 16);
      context.quadraticCurveTo(point.x, point.y - 8, point.x + 14, point.y + 20);
      context.stroke();
    }
  }
  context.restore();
}

function drawCanopy(context: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string): void {
  context.beginPath();
  context.moveTo(x - radius, y + radius * 0.15);
  context.quadraticCurveTo(x - radius * 0.92, y - radius * 0.78, x - radius * 0.2, y - radius * 0.7);
  context.quadraticCurveTo(x + radius * 0.18, y - radius * 1.12, x + radius * 0.52, y - radius * 0.47);
  context.quadraticCurveTo(x + radius * 1.08, y - radius * 0.42, x + radius, y + radius * 0.22);
  context.quadraticCurveTo(x + radius * 0.32, y + radius * 0.7, x - radius, y + radius * 0.15);
  context.closePath();
  context.fillStyle = color;
  context.fill();
}

function drawForest(context: CanvasRenderingContext2D, forest: ForestPatch, seed: number, detailScale: number): void {
  polygonPath(context, forest.points);
  context.fillStyle = "rgba(52, 94, 70, 0.18)";
  context.fill();
  context.save();
  context.clip();
  const random = seededRandom(hashSeed(`${seed}:${forest.id}:vegetation`));
  const minX = Math.min(...forest.points.map((point) => point.x));
  const maxX = Math.max(...forest.points.map((point) => point.x));
  const minY = Math.min(...forest.points.map((point) => point.y));
  const maxY = Math.max(...forest.points.map((point) => point.y));
  const count = detailScale < 1.06 ? 28 : Math.min(150, Math.round(34 + detailScale * 38));
  const colors = ["#486b54", "#52775a", "#607d5b", "#3d604d"];
  let placed = 0;
  let attempts = 0;
  while (placed < count && attempts < count * 30) {
    attempts += 1;
    const x = minX + random() * (maxX - minX);
    const y = minY + random() * (maxY - minY);
    if (!pointInPolygon({ x, y }, forest.points)) continue;
    const radius = 2.4 + random() * (detailScale > 1.45 ? 3.8 : 2.2);
    drawCanopy(context, x, y, radius, colors[Math.floor(random() * colors.length)]);
    if (detailScale > 1.55) {
      context.strokeStyle = "rgba(82, 67, 53, 0.38)";
      context.lineWidth = 0.8;
      context.beginPath();
      context.moveTo(x, y + radius * 0.55);
      context.lineTo(x, y + radius * 1.35);
      context.stroke();
    }
    placed += 1;
  }
  context.restore();
  context.strokeStyle = "rgba(53, 87, 67, 0.55)";
  context.lineWidth = 1.4;
  polygonPath(context, forest.points);
  context.stroke();
}

export function renderAtlasTerrain({ canvas, world, styleMode, detailScale }: AtlasRenderOptions): void {
  const width = Math.max(1, canvas.clientWidth || canvas.parentElement?.clientWidth || 1);
  const height = Math.max(1, canvas.clientHeight || canvas.parentElement?.clientHeight || 1);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const detailDensity = Math.min(2.35, Math.max(1, detailScale));
  const pixelDensity = dpr * detailDensity;
  const pixelWidth = Math.floor(width * pixelDensity);
  const pixelHeight = Math.floor(height * pixelDensity);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(pixelDensity * width / WORLD_WIDTH, 0, 0, pixelDensity * height / WORLD_HEIGHT, 0, 0);
  context.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  const parchment = styleMode === "parchment";
  drawWater(context, parchment, world.seed);

  context.save();
  polygonPath(context, world.terrain.coastline);
  context.shadowColor = "rgba(24, 37, 39, 0.4)";
  context.shadowBlur = 12;
  context.shadowOffsetY = 7;
  context.fillStyle = "#c9b788";
  context.fill();
  context.restore();

  context.save();
  polygonPath(context, world.terrain.coastline);
  context.clip();
  drawTerrainTexture(context, world.seed);
  world.terrain.mountainRanges.forEach((range) => drawRidge(context, range, detailScale));
  world.forests.forEach((forest) => drawForest(context, forest, world.seed, detailScale));
  context.restore();

  world.terrain.islands.forEach((island) => drawIsland(context, island));
  context.strokeStyle = parchment ? "#735c43" : "#644f3f";
  context.lineWidth = 2.4;
  polygonPath(context, world.terrain.coastline);
  context.stroke();
}
