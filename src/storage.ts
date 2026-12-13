import type { Building, WorldData } from "./types";
import { generateTerrain } from "./map-engine/worldGenerator";

const STORAGE_KEY = "fantasy-world-studio:world";

export function loadWorld(fallback: WorldData): WorldData {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return fallback;
    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || !("schemaVersion" in parsed)) return fallback;
    return normalizeWorld(parsed as Partial<WorldData>, fallback);
  } catch {
    return fallback;
  }
}

export function normalizeWorld(input: Partial<WorldData>, fallback: WorldData): WorldData {
  const settlements = Array.isArray(input.settlements) ? input.settlements : fallback.settlements;
  return {
    ...fallback,
    ...input,
    schemaVersion: 2,
    terrain: input.terrain ?? generateTerrain(input.seed ?? fallback.seed),
    settlements: settlements.map((settlement) => {
      const base = fallback.settlements.find((candidate) => candidate.id === settlement.id);
      const safeSettlement = { ...(base ?? fallback.settlements[0]), ...settlement };
      return {
        ...safeSettlement,
        buildings: Array.isArray(settlement.buildings)
          ? settlement.buildings.map((building, index) => normalizeBuilding(building, safeSettlement.x, safeSettlement.y, index))
          : [],
      };
    }),
    customBuildings: Array.isArray(input.customBuildings) ? input.customBuildings : fallback.customBuildings,
    routes: Array.isArray(input.routes) ? input.routes : fallback.routes,
    forests: Array.isArray(input.forests) ? input.forests : fallback.forests,
    markers: Array.isArray(input.markers) ? input.markers : fallback.markers,
    layers: { ...fallback.layers, ...(input.layers ?? {}) },
  };
}

function normalizeBuilding(building: Building, settlementX: number, settlementY: number, index: number): Building {
  const isLegacyLocalPosition = Math.hypot(building.x - settlementX, building.y - settlementY) > 160;
  return {
    ...building,
    x: isLegacyLocalPosition ? settlementX + ((index % 4) - 1.5) * 20 : building.x,
    y: isLegacyLocalPosition ? settlementY + (Math.floor(index / 4) - 0.5) * 18 : building.y,
  };
}

export function saveWorld(world: WorldData): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(world));
}

export function downloadWorld(world: WorldData): void {
  const content = JSON.stringify(world, null, 2);
  const blob = new Blob([content], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = (world.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "world") + ".fws.json";
  link.click();
  URL.revokeObjectURL(url);
}
