import type { AzgaarPoint, AzgaarSnapshot } from "../azgaar/types";

export interface WorldBounds {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface SpatialTile {
  id: string;
  level: number;
  x: number;
  y: number;
  size: number;
  bounds: WorldBounds;
  seed: number;
  generatorVersion: string;
  userChanges: string[];
}

export interface TileViewport {
  x: number;
  y: number;
  scale: number;
}

export const TILE_GENERATOR_VERSION = "atlas-tiles-v1";

export function worldBoundsForViewport(viewport: TileViewport, snapshot: AzgaarSnapshot, stageWidth: number, stageHeight: number, padding = 0): WorldBounds {
  const width = Math.max(1, stageWidth);
  const height = Math.max(1, stageHeight);
  const viewWidth = snapshot.width / Math.max(0.001, viewport.scale);
  const viewHeight = snapshot.height / Math.max(0.001, viewport.scale);
  const left = (-viewport.x / viewport.scale / width) * snapshot.width - padding;
  const top = (-viewport.y / viewport.scale / height) * snapshot.height - padding;
  return { left, top, right: left + viewWidth + padding * 2, bottom: top + viewHeight + padding * 2 };
}

function overlaps(a: WorldBounds, b: WorldBounds): boolean {
  return a.left <= b.right && a.right >= b.left && a.top <= b.bottom && a.bottom >= b.top;
}

function tileAt(level: number, x: number, y: number, snapshot: AzgaarSnapshot): SpatialTile {
  const count = 2 ** level;
  const size = Math.max(snapshot.width, snapshot.height) / count;
  const bounds = { left: x * size, top: y * size, right: (x + 1) * size, bottom: (y + 1) * size };
  return {
    id: `${snapshot.seed}:${TILE_GENERATOR_VERSION}:${level}:${x}:${y}`,
    level,
    x,
    y,
    size,
    bounds,
    seed: snapshot.seed,
    generatorVersion: TILE_GENERATOR_VERSION,
    userChanges: [],
  };
}

export class TileManager {
  readonly generatorVersion = TILE_GENERATOR_VERSION;

  getDetailLevel(scale: number): number {
    return Math.max(0, Math.min(8, Math.floor(Math.log2(Math.max(1, scale)) / 2)));
  }

  getVisibleTiles(snapshot: AzgaarSnapshot, viewport: TileViewport, stageWidth: number, stageHeight: number, preload = 1): SpatialTile[] {
    const level = this.getDetailLevel(viewport.scale);
    const count = 2 ** level;
    const tileSize = Math.max(snapshot.width, snapshot.height) / count;
    const view = worldBoundsForViewport(viewport, snapshot, stageWidth, stageHeight, tileSize * preload);
    const minX = Math.max(0, Math.floor(view.left / tileSize));
    const minY = Math.max(0, Math.floor(view.top / tileSize));
    const maxX = Math.min(count - 1, Math.floor(view.right / tileSize));
    const maxY = Math.min(count - 1, Math.floor(view.bottom / tileSize));
    const tiles: SpatialTile[] = [];
    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        const tile = tileAt(level, x, y, snapshot);
        if (overlaps(tile.bounds, view)) tiles.push(tile);
      }
    }
    return tiles;
  }

  tileForPoint(point: AzgaarPoint, snapshot: AzgaarSnapshot, level: number): SpatialTile {
    const safeLevel = Math.max(0, Math.min(8, Math.round(level)));
    const count = 2 ** safeLevel;
    const size = Math.max(snapshot.width, snapshot.height) / count;
    return tileAt(safeLevel, Math.max(0, Math.min(count - 1, Math.floor(point.x / size))), Math.max(0, Math.min(count - 1, Math.floor(point.y / size))), snapshot);
  }
}

