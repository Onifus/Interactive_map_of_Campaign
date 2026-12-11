import type { WorldData } from "./types";

const STORAGE_KEY = "fantasy-world-studio:world";

export function loadWorld(fallback: WorldData): WorldData {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return fallback;
    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== "object" || !("schemaVersion" in parsed)) return fallback;
    return parsed as WorldData;
  } catch {
    return fallback;
  }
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
