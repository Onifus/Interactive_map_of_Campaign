import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import type { Building, CustomBuilding, MapStyle, Mode, Point, Settlement, ToolId, WorldData } from "../types";
import { extractAzgaarSnapshot } from "../map-engine/azgaar/bridge";
import type { AzgaarCell, AzgaarPoint, AzgaarSettlement, AzgaarSnapshot } from "../map-engine/azgaar/types";
import type { LocalBuilding, SettlementDetail, SettlementGenerationContext } from "../map-engine/detailGenerator";
import { SettlementDetailCache } from "../map-engine/spatial/SettlementDetailCache";
import { TileManager, worldBoundsForViewport } from "../map-engine/spatial/TileManager";
import { SettlementDetailWorkerClient } from "../map-engine/SettlementDetailWorkerClient";
import { hashSeed, seededRandom } from "../map-engine/prng";
import { Icon } from "./Icon";

interface AzgaarAtlasEngineProps {
  world: WorldData;
  selectedId: string;
  mode: Mode;
  styleMode: MapStyle;
  tool: ToolId;
  onToolChange: (tool: ToolId) => void;
  onSelectSettlement: (settlement: Settlement) => void;
  onSelectBuilding: (building: Building) => void;
  onOpenLocation: (settlement: Settlement) => void;
  onMapAction: (point: Point) => void;
  onZoomChange: (zoom: number) => void;
  customBuildings: CustomBuilding[];
  onRenameCustomBuilding: (settlementId: string, building: Building) => void;
  onAddCustomBuilding: (settlementId: string, building: Building) => void;
}

type InitStatus = "app-init" | "resources" | "geography" | "renderer" | "editor" | "ready" | "error";

interface Viewport {
  x: number;
  y: number;
  scale: number;
}

interface SelectedBuildingState {
  building: Building;
  settlementId: string;
}

const MAX_DETAIL_LEVEL = 20;
const MIN_SCALE = 0.72;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function pointsToPath(points: AzgaarPoint[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function smoothPath(points: AzgaarPoint[]): string {
  if (points.length < 2) return "";
  if (points.length === 2) return `M${points[0].x} ${points[0].y}L${points[1].x} ${points[1].y}`;
  let path = `M${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    path += `Q${current.x} ${current.y} ${(current.x + next.x) / 2} ${(current.y + next.y) / 2}`;
  }
  const penultimate = points[points.length - 2];
  const last = points[points.length - 1];
  return `${path}Q${penultimate.x} ${penultimate.y} ${last.x} ${last.y}`;
}

function statusLabel(status: InitStatus): string {
  if (status === "app-init") return "Inicializace aplikace";
  if (status === "resources") return "Načítání zdrojů";
  if (status === "geography") return "Generování geografických dat";
  if (status === "renderer") return "Příprava atlasového rendereru";
  if (status === "editor") return "Příprava editoru";
  if (status === "error") return "Inicializace selhala";
  return "Připraveno";
}

function biomeKind(cell: AzgaarCell): "forest" | "desert" | "wetland" | "tundra" | "grassland" | "unknown" {
  const name = cell.biomeName.toLowerCase();
  if (/(forest|woodland|taiga|jungle|rainforest)/.test(name)) return "forest";
  if (/(desert|arid|dune)/.test(name)) return "desert";
  if (/(wetland|swamp|marsh|wet)/.test(name)) return "wetland";
  if (/(tundra|glacier|polar|snow)/.test(name)) return "tundra";
  if (/(grassland|prairie|steppe|savanna|plain)/.test(name)) return "grassland";
  return "unknown";
}

function biomeTone(cell: AzgaarCell, styleMode: MapStyle): string {
  if (cell.water) {
    const depth = clamp(cell.height / 20, 0, 1);
    return styleMode === "parchment" ? `rgb(${53 + depth * 20}, ${99 + depth * 22}, ${108 + depth * 20})` : `rgb(${36 + depth * 24}, ${74 + depth * 28}, ${88 + depth * 24})`;
  }
  const height = cell.height;
  const biomeShift = Math.abs(hashSeed(cell.biomeName)) % 5 * 3;
  if (height >= 82) return `rgb(${159 + biomeShift}, ${158 + biomeShift}, ${146 + biomeShift})`;
  if (height >= 68) return `rgb(${126 + biomeShift}, ${124 + biomeShift}, ${106 + biomeShift})`;
  if (biomeKind(cell) === "desert" || height <= 28) return `rgb(${179 + biomeShift}, ${159 + biomeShift}, ${111 + biomeShift})`;
  if (biomeKind(cell) === "wetland") return `rgb(${118 + biomeShift}, ${146 + biomeShift}, ${110 + biomeShift})`;
  if (biomeKind(cell) === "tundra") return `rgb(${182 + biomeShift}, ${181 + biomeShift}, ${164 + biomeShift})`;
  return styleMode === "parchment" ? `rgb(${170 + biomeShift}, ${168 + biomeShift}, ${120 + biomeShift})` : `rgb(${117 + biomeShift}, ${135 + biomeShift}, ${100 + biomeShift})`;
}

function isForestCell(cell: AzgaarCell): boolean {
  return !cell.water && biomeKind(cell) === "forest";
}

function mapToScreen(point: AzgaarPoint, view: { left: number; top: number; right: number; bottom: number }, width: number, height: number): AzgaarPoint {
  return { x: ((point.x - view.left) / Math.max(1, view.right - view.left)) * width, y: ((point.y - view.top) / Math.max(1, view.bottom - view.top)) * height };
}

function cellIntersectsView(cell: AzgaarCell, view: { left: number; top: number; right: number; bottom: number }): boolean {
  const xs = cell.polygon.map((point) => point.x);
  const ys = cell.polygon.map((point) => point.y);
  return Math.min(...xs) <= view.right && Math.max(...xs) >= view.left && Math.min(...ys) <= view.bottom && Math.max(...ys) >= view.top;
}

function drawMountainMass(context: CanvasRenderingContext2D, cell: AzgaarCell, view: { left: number; top: number; right: number; bottom: number }, width: number, height: number): void {
  const peak = clamp((cell.height - 56) / 44, 0, 1);
  if (peak <= 0) return;
  const polygon = cell.polygon.map((point) => mapToScreen(point, view, width, height));
  const center = mapToScreen(cell.center, view, width, height);
  const size = Math.max(3, Math.min(width, height) * 0.02 * peak);
  context.save();
  context.globalAlpha = 0.18 + peak * 0.46;
  context.beginPath();
  polygon.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y));
  context.closePath();
  const shade = context.createLinearGradient(center.x - size, center.y - size, center.x + size, center.y + size);
  shade.addColorStop(0, "rgba(245, 239, 211, 0.9)");
  shade.addColorStop(0.42, "rgba(152, 145, 130, 0.7)");
  shade.addColorStop(1, "rgba(70, 65, 65, 0.72)");
  context.fillStyle = shade;
  context.fill();
  context.globalAlpha *= 0.72;
  context.fillStyle = "rgba(236, 229, 200, 0.72)";
  context.beginPath();
  context.moveTo(center.x, center.y - size * 1.6);
  context.lineTo(center.x - size * 1.6, center.y + size * 1.1);
  context.lineTo(center.x, center.y + size * 0.48);
  context.lineTo(center.x + size * 0.55, center.y - size * 0.16);
  context.closePath();
  context.fill();
  context.restore();
}

function drawForestPatch(context: CanvasRenderingContext2D, cell: AzgaarCell, view: { left: number; top: number; right: number; bottom: number }, width: number, height: number, zoomLevel: number): void {
  if (!isForestCell(cell) || cell.burg > 0 || cell.river > 0) return;
  const center = mapToScreen(cell.center, view, width, height);
  const density = cell.biomeName.toLowerCase().includes("rain") ? 0.92 : cell.biomeName.toLowerCase().includes("taiga") ? 0.78 : 0.64;
  const size = Math.max(4, Math.min(width, height) * 0.012 * density);
  const random = seededRandom(hashSeed(`${cell.id}:forest-canopy`));
  context.save();
  context.globalAlpha = 0.18 + density * 0.28;
  context.fillStyle = "#49634d";
  context.beginPath();
  for (let index = 0; index < 7; index += 1) {
    const angle = (Math.PI * 2 * index) / 7;
    const radius = size * (0.8 + random() * 0.42);
    const point = { x: center.x + Math.cos(angle) * radius, y: center.y + Math.sin(angle) * radius * 0.7 };
    index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y);
  }
  context.closePath();
  context.fill();
  const treeCount = zoomLevel > 10 ? Math.min(7, Math.ceil(density * 7)) : 3;
  context.fillStyle = "#304c39";
  for (let index = 0; index < treeCount; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = random() * size * 0.9;
    const x = center.x + Math.cos(angle) * radius;
    const y = center.y + Math.sin(angle) * radius * 0.7;
    context.beginPath();
    context.arc(x, y, Math.max(1.2, size * (0.16 + random() * 0.12)), 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawTerrain(canvas: HTMLCanvasElement, snapshot: AzgaarSnapshot, viewport: Viewport, styleMode: MapStyle): void {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const context = canvas.getContext("2d");
  if (!context) return;
  const view = worldBoundsForViewport(viewport, snapshot, rect.width, rect.height, 18);
  const zoomLevel = Math.min(MAX_DETAIL_LEVEL, Math.max(0, Math.round(Math.log2(Math.max(1, viewport.scale)))));
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, rect.width, rect.height);
  const highDetailGround = zoomLevel >= 6;
  context.fillStyle = highDetailGround
    ? styleMode === "parchment" ? "#a98a62" : "#718268"
    : styleMode === "parchment" ? "#4e777e" : "#1c4656";
  context.fillRect(0, 0, rect.width, rect.height);
  for (const cell of snapshot.cells) {
    if (!cellIntersectsView(cell, view)) continue;
    if (!highDetailGround) {
      const polygon = cell.polygon.map((point) => mapToScreen(point, view, rect.width, rect.height));
      const path = new Path2D();
      polygon.forEach((point, index) => index ? path.lineTo(point.x, point.y) : path.moveTo(point.x, point.y));
      path.closePath();
      context.fillStyle = biomeTone(cell, styleMode);
      context.fill(path);
      if (!cell.water && cell.height > 42) {
        const shade = clamp((cell.height - 40) / 60, 0, 1);
        context.fillStyle = `rgba(56, 49, 44, ${0.025 + shade * 0.07})`;
        context.fill(path);
      }
      drawMountainMass(context, cell, view, rect.width, rect.height);
      if (zoomLevel >= 2) drawForestPatch(context, cell, view, rect.width, rect.height, zoomLevel);
    }
  }
}

function toLegacyPoint(point: AzgaarPoint, snapshot: AzgaarSnapshot): Point {
  return { x: (point.x / snapshot.width) * 1200, y: (point.y / snapshot.height) * 800 };
}

function detailLevelForScale(scale: number): number {
  return Math.min(MAX_DETAIL_LEVEL, Math.max(0, Math.round(Math.log2(Math.max(1, scale)))));
}

function metersPerPixel(snapshot: AzgaarSnapshot | null, scale: number, stageWidth: number): number {
  if (!snapshot) return 0;
  return snapshot.metrics.worldWidthKm * 1000 / Math.max(1, scale * stageWidth);
}

function physicalScaleLabel(snapshot: AzgaarSnapshot | null, scale: number, stageWidth: number): string {
  const meters = metersPerPixel(snapshot, scale, stageWidth);
  if (!meters) return `Scale ${Math.round(scale * 100)}%`;
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km/px`;
  if (meters >= 1) return `${meters.toFixed(1)} m/px`;
  return `${Math.max(1, Math.round(meters * 100))} cm/px`;
}

function visibleInMap(settlement: AzgaarSettlement, viewport: Viewport, snapshot: AzgaarSnapshot, stageWidth: number, stageHeight: number): boolean {
  const bounds = visibleWorldBounds(viewport, snapshot, stageWidth, stageHeight);
  return settlement.x >= bounds.left && settlement.x <= bounds.right && settlement.y >= bounds.top && settlement.y <= bounds.bottom;
}

function visibleWorldBounds(viewport: Viewport, snapshot: AzgaarSnapshot, stageWidth: number, stageHeight: number): { left: number; top: number; right: number; bottom: number } {
  const padding = viewport.scale > 6 ? 24 : viewport.scale > 2.2 ? 52 : 80;
  return {
    left: ((-viewport.x / viewport.scale) / stageWidth) * snapshot.width - padding,
    top: ((-viewport.y / viewport.scale) / stageHeight) * snapshot.height - padding,
    right: (((stageWidth - viewport.x) / viewport.scale) / stageWidth) * snapshot.width + padding,
    bottom: (((stageHeight - viewport.y) / viewport.scale) / stageHeight) * snapshot.height + padding,
  };
}

function visiblePath(points: AzgaarPoint[], viewport: Viewport, snapshot: AzgaarSnapshot, stageWidth: number, stageHeight: number): boolean {
  if (!points.length) return false;
  const bounds = visibleWorldBounds(viewport, snapshot, stageWidth, stageHeight);
  let minX = points[0].x;
  let minY = points[0].y;
  let maxX = points[0].x;
  let maxY = points[0].y;
  for (const point of points.slice(1)) {
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }
  return minX <= bounds.right && maxX >= bounds.left && minY <= bounds.bottom && maxY >= bounds.top;
}

function pathNearPoint(points: AzgaarPoint[], point: AzgaarPoint, maxDistance: number): boolean {
  return points.some((candidate) => Math.hypot(candidate.x - point.x, candidate.y - point.y) <= maxDistance);
}

function visibleAtScale(settlement: AzgaarSettlement, scale: number): boolean {
  if (scale < 2.2) return settlement.capital || settlement.population >= 28 || settlement.index % 80 === 0;
  if (scale < 4.2) return settlement.capital || settlement.population >= 12 || settlement.index % 28 === 0;
  return true;
}

function syntheticSettlement(settlement: AzgaarSettlement, snapshot: AzgaarSnapshot): Settlement {
  return {
    id: settlement.id,
    name: settlement.name,
    kind: settlement.capital ? "capital" : settlement.group === "city" ? "city" : settlement.group === "fortress" ? "fortress" : "village",
    region: snapshot.states.find((state) => state.index === settlement.state)?.name ?? "Unclaimed lands",
    x: (settlement.x / snapshot.width) * 1200,
    y: (settlement.y / snapshot.height) * 800,
    population: Math.round(settlement.population * 1000),
    description: `${settlement.type} generated from Azgaar geographic data.`,
    buildings: [],
  };
}

export function AzgaarAtlasEngine({ world, selectedId, mode, styleMode, tool, onToolChange, onSelectSettlement, onSelectBuilding, onOpenLocation, onMapAction, onZoomChange, customBuildings, onRenameCustomBuilding, onAddCustomBuilding }: AzgaarAtlasEngineProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoomReadoutRef = useRef<HTMLDivElement>(null);
  const zoomPercentRef = useRef<HTMLSpanElement>(null);
  const zoomLevelRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<Viewport>({ x: 0, y: 0, scale: 1 });
  const committedViewportRef = useRef<Viewport>({ x: 0, y: 0, scale: 1 });
  const panRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const wheelFrameRef = useRef<number | null>(null);
  const viewportCommitRef = useRef<number | null>(null);
  const wheelIntentRef = useRef({ clientX: 0, clientY: 0, deltaY: 0 });
  const wheelHandlerRef = useRef<(event: globalThis.WheelEvent) => void>(() => undefined);
  const pendingCameraClearRef = useRef(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [status, setStatus] = useState<InitStatus>("app-init");
  const [error, setError] = useState("");
  const [snapshot, setSnapshot] = useState<AzgaarSnapshot | null>(null);
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, scale: 1 });
  const [detailRevision, setDetailRevision] = useState(0);
  const [initDuration, setInitDuration] = useState(0);
  const [selectedBuilding, setSelectedBuilding] = useState<SelectedBuildingState | null>(null);
  const [buildingName, setBuildingName] = useState("");
  const tileManagerRef = useRef(new TileManager());
  const detailCacheRef = useRef(new SettlementDetailCache(48));
  const detailWorkerRef = useRef<SettlementDetailWorkerClient | null>(null);
  const initTokenRef = useRef(0);
  const initStartedAtRef = useRef(0);
  const pollTimerRef = useRef<number | null>(null);
  const source = `/Fantasy-Map-Generator/index.html?seed=${encodeURIComponent(String(world.seed))}&from=FWS-data-engine`;

  useEffect(() => {
    const worker = new SettlementDetailWorkerClient();
    detailWorkerRef.current = worker;
    return () => {
      worker.dispose();
      detailWorkerRef.current = null;
    };
  }, []);

  useEffect(() => {
    initTokenRef.current += 1;
    if (pollTimerRef.current !== null) window.clearTimeout(pollTimerRef.current);
    detailWorkerRef.current?.cancel();
    detailCacheRef.current.clear();
    setSnapshot(null);
    setError("");
    setStatus("resources");
    setInitDuration(0);
    initStartedAtRef.current = performance.now();
    viewportRef.current = { x: 0, y: 0, scale: 1 };
    committedViewportRef.current = viewportRef.current;
    setViewport(viewportRef.current);
    return () => {
      initTokenRef.current += 1;
      if (pollTimerRef.current !== null) window.clearTimeout(pollTimerRef.current);
    };
  }, [source, reloadKey]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || !snapshot) return;
    const draw = (): void => drawTerrain(canvas, snapshot, viewport, styleMode);
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [snapshot, styleMode, viewport]);

  useLayoutEffect(() => {
    if (!pendingCameraClearRef.current) return;
    pendingCameraClearRef.current = false;
    stageRef.current?.classList.remove("is-camera-moving");
    cameraRef.current?.style.setProperty("transform", "none");
  }, [viewport]);

  useEffect(() => () => {
    if (wheelFrameRef.current !== null) cancelAnimationFrame(wheelFrameRef.current);
    if (viewportCommitRef.current !== null) window.clearTimeout(viewportCommitRef.current);
    if (pollTimerRef.current !== null) window.clearTimeout(pollTimerRef.current);
  }, []);

  const onFrameLoad = (): void => {
    const frame = frameRef.current;
    if (!frame) return;
    const token = initTokenRef.current;
    let attempts = 0;
    setStatus("geography");
    const poll = (): void => {
      if (token !== initTokenRef.current) return;
      attempts += 1;
      const nextSnapshot = extractAzgaarSnapshot(frame);
      if (nextSnapshot && nextSnapshot.cells.length > 100 && nextSnapshot.settlements.length > 0) {
        setInitDuration(Math.round(performance.now() - initStartedAtRef.current));
        setStatus("renderer");
        setSnapshot(nextSnapshot);
        window.setTimeout(() => { if (token === initTokenRef.current) setStatus("editor"); }, 40);
        window.setTimeout(() => { if (token === initTokenRef.current) setStatus("ready"); }, 100);
        return;
      }
      if (attempts >= 150) {
        setError("Azgaar nedodal geografický datový balík FMG.pack do 18 sekund.");
        setStatus("error");
        return;
      }
      pollTimerRef.current = window.setTimeout(poll, 120);
    };
    poll();
  };

  const mapPointFromPointer = (clientX: number, clientY: number): AzgaarPoint | null => {
    const stage = stageRef.current;
    if (!stage || !snapshot) return null;
    const bounds = stage.getBoundingClientRect();
    const screenX = clientX - bounds.left;
    const screenY = clientY - bounds.top;
    return { x: ((screenX - viewportRef.current.x) / viewportRef.current.scale / bounds.width) * snapshot.width, y: ((screenY - viewportRef.current.y) / viewportRef.current.scale / bounds.height) * snapshot.height };
  };

  const applyViewportToDom = (next: Viewport): Viewport => {
    const clamped = { ...next, scale: clamp(next.scale, MIN_SCALE, 2 ** MAX_DETAIL_LEVEL) };
    viewportRef.current = clamped;
    const moving = stageRef.current?.classList.contains("is-camera-moving") ?? false;
    if (moving) {
      const base = committedViewportRef.current;
      const ratio = clamped.scale / Math.max(0.001, base.scale);
      const deltaX = clamped.x - ratio * base.x;
      const deltaY = clamped.y - ratio * base.y;
      cameraRef.current?.style.setProperty("transform", `translate3d(${deltaX}px, ${deltaY}px, 0) scale(${ratio})`);
    } else {
      cameraRef.current?.style.setProperty("transform", "none");
    }
    if (zoomReadoutRef.current) zoomReadoutRef.current.dataset.zoomLevel = clamped.scale.toFixed(2);
    if (zoomPercentRef.current) zoomPercentRef.current.textContent = physicalScaleLabel(snapshot, clamped.scale, stageRef.current?.clientWidth ?? 1);
    if (zoomLevelRef.current) zoomLevelRef.current.textContent = `Level ${detailLevelForScale(clamped.scale)}`;
    return clamped;
  };

  const commitViewport = (next: Viewport, notify = true): void => {
    if (viewportCommitRef.current !== null) {
      window.clearTimeout(viewportCommitRef.current);
      viewportCommitRef.current = null;
    }
    const clamped = applyViewportToDom(next);
    committedViewportRef.current = clamped;
    pendingCameraClearRef.current = true;
    setViewport(clamped);
    if (notify) onZoomChange(clamped.scale);
  };

  const scheduleViewportCommit = (): void => {
    if (viewportCommitRef.current !== null) window.clearTimeout(viewportCommitRef.current);
    viewportCommitRef.current = window.setTimeout(() => {
      viewportCommitRef.current = null;
      commitViewport(viewportRef.current);
    }, 48);
  };

  const zoomAround = (clientX: number, clientY: number, factor: number): void => {
    const stage = stageRef.current;
    if (!stage) return;
    const bounds = stage.getBoundingClientRect();
    const point = mapPointFromPointer(clientX, clientY);
    if (!point) return;
    const screenX = clientX - bounds.left;
    const screenY = clientY - bounds.top;
    const nextScale = clamp(viewportRef.current.scale * factor, MIN_SCALE, 2 ** MAX_DETAIL_LEVEL);
    const next = { scale: nextScale, x: screenX - (point.x / snapshot!.width) * bounds.width * nextScale, y: screenY - (point.y / snapshot!.height) * bounds.height * nextScale };
    stage.classList.add("is-camera-moving");
    applyViewportToDom(next);
    scheduleViewportCommit();
  };

  const handleWheel = (event: globalThis.WheelEvent): void => {
    wheelIntentRef.current.clientX = event.clientX;
    wheelIntentRef.current.clientY = event.clientY;
    wheelIntentRef.current.deltaY += event.deltaY;
    if (wheelFrameRef.current !== null) return;
    wheelFrameRef.current = requestAnimationFrame(() => {
      const intent = wheelIntentRef.current;
      const deltaY = intent.deltaY;
      intent.deltaY = 0;
      wheelFrameRef.current = null;
      zoomAround(intent.clientX, intent.clientY, clamp(Math.pow(1.0018, -deltaY), 0.82, 1.22));
    });
  };

  wheelHandlerRef.current = handleWheel;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: globalThis.WheelEvent): void => {
      // React's delegated wheel handler can be passive in Chromium. Register
      // this listener explicitly so the map can own the gesture and prevent
      // the page from moving underneath the camera.
      if (event.cancelable) event.preventDefault();
      wheelHandlerRef.current(event);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.button !== 0 || tool !== "select") return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("button, a, [data-map-object]")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (!panRef.current || panRef.current.pointerId !== event.pointerId) return;
    const next = { ...viewportRef.current, x: viewportRef.current.x + event.clientX - panRef.current.x, y: viewportRef.current.y + event.clientY - panRef.current.y };
    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    stageRef.current?.classList.add("is-camera-moving");
    applyViewportToDom(next);
  };

  const finishPointerGesture = (): void => {
    if (!panRef.current) return;
    panRef.current = null;
    commitViewport(viewportRef.current, false);
  };

  const handleMapClick = (event: React.MouseEvent<SVGSVGElement>): void => {
    if (tool === "select" || !snapshot) return;
    const point = mapPointFromPointer(event.clientX, event.clientY);
    if (point) onMapAction(toLegacyPoint(point, snapshot));
  };

  const stageSize = stageRef.current;
  const visibleSettlements = snapshot && stageSize ? snapshot.settlements.filter((settlement) => (settlement.id === selectedId || visibleAtScale(settlement, viewport.scale)) && visibleInMap(settlement, viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight)) : [];
  const visibleRivers = snapshot && stageSize ? snapshot.rivers.filter((river) => visiblePath(river.points, viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight)) : snapshot?.rivers ?? [];
  const visibleRoutes = snapshot && stageSize ? snapshot.routes.filter((route) => visiblePath(route.points, viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight)) : snapshot?.routes ?? [];
  const visibleTiles = snapshot && stageSize ? tileManagerRef.current.getVisibleTiles(snapshot, viewport, stageSize.clientWidth, stageSize.clientHeight, 1) : [];
  const focusedSettlementId = viewport.scale >= 7 && visibleSettlements.length > 0
    ? visibleSettlements.find((settlement) => settlement.id === selectedId)?.id ?? visibleSettlements.reduce((closest, settlement) => {
      const stageWidth = stageSize?.clientWidth ?? 1;
      const stageHeight = stageSize?.clientHeight ?? 1;
      const centerX = ((stageWidth / 2 - viewport.x) / viewport.scale / stageWidth) * (snapshot?.width ?? 1);
      const centerY = ((stageHeight / 2 - viewport.y) / viewport.scale / stageHeight) * (snapshot?.height ?? 1);
      const closestDistance = Math.hypot(closest.x - centerX, closest.y - centerY);
      const settlementDistance = Math.hypot(settlement.x - centerX, settlement.y - centerY);
      return settlementDistance < closestDistance ? settlement : closest;
    }).id
    : null;
  const detailContextFor = (settlement: AzgaarSettlement): SettlementGenerationContext => {
    const metrics = snapshot?.metrics ?? { worldWidthKm: 5000, worldHeightKm: 3500, metersPerWorldUnit: 3500, generatorVersion: "fallback" };
    const localTerrainRadius = Math.max(36, 180_000 / Math.max(1, metrics.metersPerWorldUnit));
    const localRoadRadius = Math.max(20, 120_000 / Math.max(1, metrics.metersPerWorldUnit));
    const center = { x: settlement.x, y: settlement.y };
    return {
      cells: snapshot?.cells.filter((cell) => Math.hypot(cell.center.x - center.x, cell.center.y - center.y) < localTerrainRadius) ?? [],
      rivers: snapshot?.rivers.filter((river) => river.points.some((point) => pathNearPoint([point], center, localRoadRadius))) ?? [],
      routes: snapshot?.routes.filter((route) => pathNearPoint(route.points, center, localRoadRadius)) ?? [],
      metrics,
    };
  };
  const detailKeyFor = (settlement: AzgaarSettlement): string => `${snapshot?.seed ?? world.seed}:${snapshot?.metrics.generatorVersion ?? "fallback"}:${settlement.id}`;

  useEffect(() => {
    if (!snapshot || !detailWorkerRef.current || viewport.scale < 1.7) return;
    const token = initTokenRef.current;
    const targets = viewport.scale >= 7
      ? visibleSettlements.filter((settlement) => settlement.id === focusedSettlementId)
      : visibleSettlements.slice(0, 18);
    targets.forEach((settlement, index) => {
      const key = detailKeyFor(settlement);
      if (detailCacheRef.current.has(key)) return;
      detailWorkerRef.current?.request(key, settlement, world.seed, detailContextFor(settlement), index).then((detail) => {
        if (token !== initTokenRef.current || !detailCacheRef.current || detailCacheRef.current.has(key)) return;
        detailCacheRef.current.set(key, detail);
        setDetailRevision((revision) => revision + 1);
      }).catch(() => undefined);
    });
  }, [snapshot, world.seed, viewport.scale, visibleSettlements.map((settlement) => settlement.id).join(","), focusedSettlementId]);

  const getDetail = (settlement: AzgaarSettlement): SettlementDetail | undefined => detailCacheRef.current.get(detailKeyFor(settlement));
  const stageStatus = status === "ready" ? "ready" : status === "error" ? "error" : "loading";
  const mapView = snapshot && stageSize ? worldBoundsForViewport(viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight, 0) : { left: 0, top: 0, right: snapshot?.width ?? 1, bottom: snapshot?.height ?? 1 };
  const focusSettlement = (settlement: Settlement): void => {
    onOpenLocation(settlement);
    const sourceSettlement = snapshot?.settlements.find((candidate) => candidate.id === settlement.id);
    const stage = stageRef.current;
    if (!sourceSettlement || !stage || !snapshot) return;
    const bounds = stage.getBoundingClientRect();
    const scale = Math.max(viewportRef.current.scale, 2.8);
    commitViewport({ scale, x: bounds.width / 2 - (sourceSettlement.x / snapshot.width) * bounds.width * scale, y: bounds.height / 2 - (sourceSettlement.y / snapshot.height) * bounds.height * scale });
  };
  const handleBuildingSelect = (building: Building, settlementId: string): void => {
    setSelectedBuilding({ building, settlementId });
    setBuildingName(building.name);
    onSelectBuilding(building);
  };
  const saveBuildingName = (): void => {
    if (!selectedBuilding || !buildingName.trim()) return;
    const updated = { ...selectedBuilding.building, name: buildingName.trim() };
    setSelectedBuilding({ ...selectedBuilding, building: updated });
    onRenameCustomBuilding(selectedBuilding.settlementId, updated);
  };
  const addBuilding = (): void => {
    if (!snapshot) return;
    const settlement = snapshot.settlements.find((candidate) => candidate.id === selectedBuilding?.settlementId) ?? snapshot.settlements.find((candidate) => candidate.id === selectedId) ?? visibleSettlements[0];
    if (!settlement) return;
    const count = customBuildings.filter((building) => building.settlementId === settlement.id).length;
    const metersPerUnit = snapshot.metrics.metersPerWorldUnit;
    const width = 18 / metersPerUnit;
    const height = 12 / metersPerUnit;
    const building: Building = { id: `manual-building-${hashSeed(`${world.seed}:${settlement.id}:${count + 1}`)}`, name: `New building ${count + 1}`, x: settlement.x + (count % 3 - 1) * width * 2.4, y: settlement.y + (Math.floor(count / 3) - 1) * height * 2.4, width, height, kind: "house" };
    onAddCustomBuilding(settlement.id, building);
    handleBuildingSelect(building, settlement.id);
  };

  return <section className="azgaar-atlas-engine" aria-label="Fantasy atlas map engine" data-init-status={status} data-cell-count={snapshot?.cells.length ?? 0} data-settlement-count={snapshot?.settlements.length ?? 0} data-river-count={snapshot?.rivers.length ?? 0} data-tile-count={visibleTiles.length} data-tile-level={snapshot ? tileManagerRef.current.getDetailLevel(viewport.scale) : 0} data-detail-cache-size={detailCacheRef.current.size} data-detail-revision={detailRevision} data-init-duration={initDuration} data-world-width-km={snapshot?.metrics.worldWidthKm ?? 0} data-meters-per-world-unit={snapshot?.metrics.metersPerWorldUnit ?? 0} data-meters-per-pixel={metersPerPixel(snapshot, viewport.scale, stageSize?.clientWidth ?? 1).toFixed(4)} data-render-mode="viewport-canvas-plus-svg">
    <iframe key={`${source}:${reloadKey}`} ref={frameRef} className="azgaar-bootstrap-frame" src={source} title="Azgaar data engine" aria-hidden="true" tabIndex={-1} onLoad={onFrameLoad} />
    <div ref={stageRef} className={`atlas-map-stage is-${stageStatus}`} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={finishPointerGesture} onPointerCancel={finishPointerGesture}>
      <div className="atlas-map-toolbar">
        <div className="atlas-map-title"><span className="map-stage-kicker">FANTASY ATLAS / {mode === "GM" ? "GAME MASTER" : "PLAYER"}</span><strong>Physical world map</strong><small>{snapshot ? `${snapshot.cells.length.toLocaleString("cs-CZ")} cells · ${snapshot.rivers.length} rivers · ${snapshot.settlements.length} settlements` : "Preparing geography…"}</small></div>
        <div className="atlas-tool-group" aria-label="Map tools">
          {(["select", "road", "marker", "label"] as ToolId[]).map((nextTool) => <button key={nextTool} className={tool === nextTool ? "is-active" : ""} onClick={() => onToolChange(nextTool)} title={nextTool}><Icon name={nextTool === "select" ? "crosshair" : nextTool === "road" ? "route" : nextTool === "marker" ? "pin" : "type"} size={14} /></button>)}
        </div>
      </div>
      <div ref={cameraRef} className="atlas-camera" style={{ transform: "none" }}>
        <canvas ref={canvasRef} className="atlas-terrain-canvas" aria-hidden="true" />
        {snapshot && <svg className="atlas-vector-layer" viewBox={`${mapView.left} ${mapView.top} ${Math.max(1, mapView.right - mapView.left)} ${Math.max(1, mapView.bottom - mapView.top)}`} preserveAspectRatio="none" role="application" aria-label="Physical fantasy atlas" onClick={handleMapClick}>
          <defs><clipPath id="atlas-viewport-clip"><rect x={mapView.left} y={mapView.top} width={Math.max(1, mapView.right - mapView.left)} height={Math.max(1, mapView.bottom - mapView.top)} /></clipPath></defs>
          <g clipPath="url(#atlas-viewport-clip)">
            <g className="atlas-detail-terrain">{visibleSettlements.filter((settlement) => viewport.scale < 7 || settlement.id === focusedSettlementId).map((settlement) => <SettlementLandscape key={`landscape-${settlement.id}`} settlement={settlement} detail={getDetail(settlement)} zoom={viewport.scale} metrics={snapshot.metrics} />)}</g>
            <g className="atlas-manual-layer">{world.layers.routes && world.routes.filter((route) => route.kind === "custom").map((route) => <path key={route.id} d={smoothPath(route.points.map((point) => ({ x: point.x / 1200 * snapshot.width, y: point.y / 800 * snapshot.height })))} className="atlas-manual-road" strokeWidth={Math.max(0.03, 16 / snapshot.metrics.metersPerWorldUnit)} />)}{world.layers.notes && world.markers.filter((marker) => marker.id.startsWith("marker-")).map((marker) => <g key={marker.id} transform={`translate(${marker.x / 1200 * snapshot.width} ${marker.y / 800 * snapshot.height})`} className="atlas-manual-marker"><circle r="3.5" /><text x="6" y="3">{marker.label}</text></g>)}</g>
            <g className="atlas-routes">{viewport.scale < 7 && <>{visibleRivers.map((river) => <path key={river.id} d={smoothPath(river.points)} className="atlas-river" strokeWidth={Math.max(0.9, Math.min(7, river.width * 4))} />)}{visibleRoutes.map((route) => <path key={route.id} d={smoothPath(route.points)} className={`atlas-road is-${route.group}`} strokeWidth={route.group === "trails" ? 0.7 : 1.25} />)}</>}</g>
            <g className="atlas-high-zoom-vegetation">{viewport.scale > 2 && snapshot.cells.filter((cell) => isForestCell(cell) && cell.index % 5 === 0 && visibleCell(cell, viewport, snapshot, stageRef.current)).map((cell) => <TreeCluster key={`trees-${cell.id}`} cell={cell} zoom={viewport.scale} metrics={snapshot.metrics} />)}</g>
            <g className="atlas-settlements">{visibleSettlements.map((settlement) => <SettlementObject key={settlement.id} settlement={settlement} detail={getDetail(settlement)} zoom={viewport.scale} detailed={viewport.scale < 7 || settlement.id === focusedSettlementId} selected={selectedId === settlement.id} onSelect={onSelectSettlement} onOpen={focusSettlement} onSelectBuilding={(building) => handleBuildingSelect(building, settlement.id)} snapshot={snapshot} customBuildings={customBuildings} />)}</g>
          </g>
        </svg>}
      </div>
      <div ref={zoomReadoutRef} className="atlas-zoom-readout" data-zoom-level={viewport.scale.toFixed(2)}><span ref={zoomPercentRef}>{physicalScaleLabel(snapshot, viewport.scale, stageSize?.clientWidth ?? 1)}</span><small ref={zoomLevelRef}>Level {detailLevelForScale(viewport.scale)}</small></div>
      <div className="atlas-status-pill"><span className={`azgaar-status-dot is-${status}`} />{statusLabel(status)}{status === "ready" && <span className="atlas-status-version">· Azgaar data engine</span>}</div>
      {status === "error" && <div className="atlas-error-card"><strong>Mapa se nepodařila připravit</strong><span>{error}</span><button onClick={() => setReloadKey((value) => value + 1)}><Icon name="refresh" size={14} /> Zkusit znovu</button></div>}
      {status === "ready" && snapshot && <div className="atlas-map-legend"><span><i className="legend-land" /> pevnina</span><span><i className="legend-water" /> voda</span><span><i className="legend-mountain" /> reliéf</span><span><i className="legend-forest" /> les</span></div>}
      {selectedBuilding && <div className="atlas-building-inspector" data-testid="building-inspector"><span className="panel-kicker">Selected building</span><strong>{selectedBuilding.building.kind}</strong><input value={buildingName} onChange={(event) => setBuildingName(event.target.value)} aria-label="Building name" /><div><button onClick={saveBuildingName}>Save name</button><button onClick={addBuilding}>Add nearby building</button></div></div>}
    </div>
  </section>;
}

function visibleCell(cell: AzgaarCell, viewport: Viewport, snapshot: AzgaarSnapshot, stage: HTMLDivElement | null): boolean {
  if (!stage) return true;
  return visibleInMap({ x: cell.center.x, y: cell.center.y } as AzgaarSettlement, viewport, snapshot, stage.clientWidth, stage.clientHeight);
}

function TreeCluster({ cell, zoom, metrics }: { cell: AzgaarCell; zoom: number; metrics: AzgaarSnapshot["metrics"] }) {
  const random = seededRandom(hashSeed(`${cell.id}:trees`));
  const count = zoom > 8 ? 7 : zoom > 4 ? 4 : 2;
  const treeScale = 1 / Math.max(1, metrics.metersPerWorldUnit);
  return <g className="tree-cluster" opacity={clamp((zoom - 1.7) / 3, 0, 0.84)}>{Array.from({ length: count }, (_, index) => { const angle = random() * Math.PI * 2; const radius = random() * 34 * treeScale; const x = cell.center.x + Math.cos(angle) * radius; const y = cell.center.y + Math.sin(angle) * radius; const size = (6 + random() * 7) * treeScale; return <g key={index} transform={`translate(${x} ${y})`}><path d={`M0 ${size * 0.9}v${size * 0.55}`} stroke="#5d4938" strokeWidth={Math.max(0.03, 2.8 * treeScale)} strokeLinecap="round" /><circle cy={-size * 0.08} r={size * 0.72} fill="#4d7354" /><circle cx={size * 0.4} cy={size * 0.08} r={size * 0.52} fill="#365f48" opacity="0.92" /><circle cx={-size * 0.38} cy={size * 0.18} r={size * 0.48} fill="#6d8858" opacity="0.88" /></g>; })}</g>;
}

function SettlementLandscape({ settlement, detail, zoom, metrics }: { settlement: AzgaarSettlement; detail: SettlementDetail | undefined; zoom: number; metrics: AzgaarSnapshot["metrics"] }) {
  if (!detail) return null;
  const opacity = clamp((zoom - 1.4) / 2.2, 0, 0.68);
  const village = settlement.group === "village";
  const meter = Math.max(1, metrics.metersPerWorldUnit);
  const boundaryStroke = Math.max(0.04, 12 / meter);
  const parcelStroke = Math.max(0.025, 3 / meter);
  const villageRoadScale = village ? 1 / Math.max(1, zoom) : 0;
  const primaryRoadWidth = Math.max(0.0015, 18 / meter, villageRoadScale * 1.4);
  const secondaryRoadWidth = Math.max(0.001, 8 / meter, villageRoadScale * 0.82);
  const showDistrictTerrain = zoom < 12 || village && zoom < 20;
  return <g className="settlement-landscape" opacity={opacity} data-settlement-landscape={settlement.id}>
    {showDistrictTerrain && <polygon points={pointsToPath(detail.boundary)} fill={settlement.capital ? "#9d8760" : "#aa966d"} stroke="#6e5d4c" strokeWidth={boundaryStroke} />}
    {showDistrictTerrain && detail.fields.map((field, index) => <polygon key={`field-${index}`} points={pointsToPath(field)} fill="#baa56d" opacity="0.56" stroke="#8c7853" strokeWidth={parcelStroke} />)}
    {showDistrictTerrain && detail.gardens.map((garden, index) => <polygon key={`garden-${index}`} points={pointsToPath(garden)} fill="#6b7b50" opacity="0.5" stroke="#536344" strokeWidth={parcelStroke} />)}
    {detail.primaryRoads.map((road, index) => <path key={`primary-${index}`} d={smoothPath(road)} className="settlement-primary-road" strokeWidth={primaryRoadWidth} />)}
    {detail.secondaryRoads.map((road, index) => <path key={`secondary-${index}`} d={smoothPath(road)} className="settlement-secondary-road" strokeWidth={secondaryRoadWidth} />)}
  </g>;
}

function SettlementObject({ settlement, detail, zoom, detailed, selected, onSelect, onOpen, onSelectBuilding, snapshot, customBuildings }: { settlement: AzgaarSettlement; detail: SettlementDetail | undefined; zoom: number; detailed: boolean; selected: boolean; onSelect: (settlement: Settlement) => void; onOpen: (settlement: Settlement) => void; onSelectBuilding: (building: Building) => void; snapshot: AzgaarSnapshot; customBuildings: CustomBuilding[] }) {
  const synthetic = syntheticSettlement(settlement, snapshot);
  const village = settlement.group === "village";
  const detailOpacity = clamp((zoom - 2) / 2.5, 0, 1);
  const blockOpacity = clamp((zoom - 4.5) / 2.5, 0, 0.88);
  const buildingOpacity = clamp((zoom - (village ? 5.2 : 7)) / (village ? 2.4 : 3.2), 0, 1);
  const iconScale = 1 / zoom;
  const overrides = new Map(customBuildings.filter((building) => building.settlementId === settlement.id).map((building) => [building.id, building]));
  const generatedIds = new Set(detail?.buildings.map((building) => building.id) ?? []);
  const buildings = detail ? [...detail.buildings.map((building) => overrides.get(building.id) ?? building), ...customBuildings.filter((building) => building.settlementId === settlement.id && !generatedIds.has(building.id))] : [];
  const showBlocks = zoom < 12;
  const showWall = zoom < 16;
  const villageSpread = detail ? Math.min(4, Math.max(1, 0.9 / Math.max(0.001, detail.radius))) : 1;
  const villageSpreadY = villageSpread * 1.8;
  const showVillageGround = village && zoom >= 7 && zoom < 220;
  return <g className={`atlas-settlement-object ${village ? "is-village" : ""} ${selected ? "is-selected" : ""}`} data-map-object="settlement" data-settlement-id={settlement.id} data-settlement-group={settlement.group} onClick={(event) => { event.stopPropagation(); onSelect(synthetic); onOpen(synthetic); }}>
    {detailed && detail && <>
      {showVillageGround && <g className="village-hamlet-ground" opacity={clamp((zoom - 7) / 4, 0.22, 0.72)}>
        <polygon points={pointsToPath(detail.boundary)} fill="#899568" stroke="#6e7c56" strokeWidth={Math.max(0.02, 5 / snapshot.metrics.metersPerWorldUnit)} />
        {detail.fields.slice(0, 5).map((field, index) => <polygon key={`village-field-${index}`} points={pointsToPath(field)} fill="#b9aa70" opacity="0.62" stroke="#8f8057" strokeWidth={Math.max(0.014, 2 / snapshot.metrics.metersPerWorldUnit)} />)}
        {detail.gardens.slice(0, 6).map((garden, index) => <polygon key={`village-garden-${index}`} points={pointsToPath(garden)} fill="#70865b" opacity="0.72" stroke="#526a4d" strokeWidth={Math.max(0.014, 2 / snapshot.metrics.metersPerWorldUnit)} />)}
      </g>}
      {village && <ellipse className="settlement-village-common" cx={settlement.x} cy={settlement.y} rx={Math.max(detail.radius * 0.46 * villageSpread, 48 / Math.max(1, zoom))} ry={Math.max(detail.radius * 0.26 * villageSpreadY, 32 / Math.max(1, zoom))} opacity={clamp((zoom - 3) / 2.5, 0.18, 0.82)} />}
      {showBlocks && <polygon points={pointsToPath(detail.boundary)} fill="#8b704e" opacity={detailOpacity * 0.14} stroke="#c39163" strokeWidth={Math.max(0.002, 12 / snapshot.metrics.metersPerWorldUnit)} />}
      {showBlocks && <g opacity={blockOpacity}>{detail.blocks.map((block, index) => <polygon key={`block-${index}`} points={pointsToPath(block)} fill="#a98a61" opacity="0.45" stroke="#715b46" strokeWidth={Math.max(0.001, 3 / snapshot.metrics.metersPerWorldUnit)} />)}</g>}
      {buildingOpacity > 0.01 && (!village || zoom >= 220) && <g opacity={buildingOpacity}>{buildings.map((building) => <BuildingObject key={building.id} building={building} onSelect={onSelectBuilding} />)}</g>}
      {village && zoom >= 5.2 && zoom < 220 && <>
        <VillageRoadGlyphs buildings={buildings} center={settlement} radius={detail.radius} spreadX={villageSpread} spreadY={villageSpreadY} zoom={zoom} />
        <g className="village-house-glyphs" opacity={clamp((zoom - 5.2) / 2.4, 0, 0.94)}>{buildings.map((building, index) => <VillageHouseGlyph key={`village-glyph-${building.id}`} building={building} center={settlement} radius={detail.radius} spreadX={villageSpread} spreadY={villageSpreadY} zoom={zoom} index={index} count={buildings.length} onSelect={onSelectBuilding} />)}</g>
      </>}
      {showWall && detail.wall && <polygon points={pointsToPath(detail.wall)} fill="none" stroke="#625242" strokeWidth={Math.max(0.04, 16 / snapshot.metrics.metersPerWorldUnit)} opacity={clamp((zoom - 4) / 3, 0, 0.8)} />}
    </>}
    <g className="atlas-settlement-marker" transform={`translate(${settlement.x} ${settlement.y}) scale(${iconScale})`} data-map-object="settlement-marker">
      <circle r={settlement.capital ? 9 : 6.5} fill={settlement.capital ? "#c47e51" : "#d2b37d"} stroke="#3b3028" strokeWidth="1.6" />
      <path d={settlement.capital ? "M-4 3V-2h8v5M-2-2v-3h4v3" : "M-3 3v-4h6v4"} fill="none" stroke="#3e322a" strokeWidth="1.1" />
      <text x="12" y="4" className="atlas-settlement-label" opacity={clamp(1 - (zoom - 4) / 4, 0.15, 1)}>{settlement.name}</text>
    </g>
  </g>;
}

function BuildingObject({ building, onSelect }: { building: LocalBuilding | Building; onSelect: (building: Building) => void }) {
  const nextBuilding: Building = { id: building.id, name: building.name, x: building.x, y: building.y, width: building.width, height: building.height, kind: building.kind === "warehouse" ? "house" : building.kind };
  const rotation = "rotation" in building ? building.rotation : 0;
  return <g className="atlas-building-object" data-map-object="building" data-building-id={building.id} transform={`rotate(${rotation} ${building.x + building.width / 2} ${building.y + building.height / 2})`} onClick={(event) => { event.stopPropagation(); onSelect(nextBuilding); }} tabIndex={0} role="button" aria-label={building.name}>
    <rect x={building.x} y={building.y} width={building.width} height={building.height} rx={Math.max(0.0002, building.width * 0.12)} fill={building.kind === "keep" ? "#8c7b62" : building.kind === "market" ? "#bc8057" : "#c39d6d"} stroke="#554333" strokeWidth={Math.max(0.00035, building.width * 0.05)} />
    <path d={`M${building.x - building.width * 0.1} ${building.y}L${building.x + building.width / 2} ${building.y - building.height * 0.38}L${building.x + building.width * 1.1} ${building.y}Z`} fill={building.kind === "keep" ? "#5b5148" : "#8f5d48"} stroke="#4b3b32" strokeWidth={Math.max(0.0003, building.width * 0.042)} />
    <path d={`M${building.x + building.width * 0.2} ${building.y + building.height * 0.55}h${building.width * 0.22}`} stroke="#eed8ac" strokeWidth={Math.max(0.0003, building.width * 0.045)} opacity="0.72" />
  </g>;
}

function villageGlyphPosition(building: LocalBuilding | Building, center: AzgaarPoint, radius: number, spreadX: number, spreadY: number, index: number, count: number): AzgaarPoint {
  const noise = (Math.abs(hashSeed(building.id)) % 1000) / 1000;
  const laneCount = 3;
  const lane = index % laneCount;
  const row = Math.floor(index / laneCount);
  const rows = Math.max(1, Math.ceil(count / laneCount));
  const progress = rows === 1 ? 0.5 : row / (rows - 1);
  const laneOffset = (lane - 1) * radius * spreadY * 0.16;
  const curve = Math.sin(progress * Math.PI) * radius * spreadY * (lane === 1 ? 0.08 : 0.045);
  return {
    x: center.x + (progress - 0.5) * radius * spreadX * 0.74 + (noise - 0.5) * radius * spreadX * 0.12,
    y: center.y + laneOffset + curve + (noise - 0.5) * radius * spreadY * 0.08,
  };
}

function VillageRoadGlyphs({ buildings, center, radius, spreadX, spreadY, zoom }: { buildings: Array<LocalBuilding | Building>; center: AzgaarPoint; radius: number; spreadX: number; spreadY: number; zoom: number }) {
  const points = buildings.map((building, index) => villageGlyphPosition(building, center, radius, spreadX, spreadY, index, buildings.length));
  const lanes = [0, 1, 2].map((lane) => points.filter((_, index) => index % 3 === lane).sort((a, b) => a.x - b.x));
  return <g className="village-glyph-roads" opacity={0.78}>
    {lanes.filter((lane) => lane.length > 1).map((lane, index) => <path key={index} d={`M${lane.map((point) => `${point.x} ${point.y}`).join("L")}`} stroke="#76563f" strokeWidth={Math.max(0.014, 0.9 / Math.max(1, zoom))} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
    {lanes[0].slice(0, Math.min(2, lanes[0].length)).map((point, index) => {
      const partner = lanes[1][index];
      return partner ? <path key={`cross-${index}`} d={`M${point.x} ${point.y}Q${(point.x + partner.x) / 2} ${(point.y + partner.y) / 2} ${partner.x} ${partner.y}`} stroke="#76563f" strokeWidth={Math.max(0.014, 0.72 / Math.max(1, zoom))} strokeLinecap="round" fill="none" opacity="0.74" /> : null;
    })}
  </g>;
}

function VillageHouseGlyph({ building, center, radius, spreadX, spreadY, zoom, index, count, onSelect }: { building: LocalBuilding | Building; center: AzgaarPoint; radius: number; spreadX: number; spreadY: number; zoom: number; index: number; count: number; onSelect: (building: Building) => void }) {
  const nextBuilding: Building = { id: building.id, name: building.name, x: building.x, y: building.y, width: building.width, height: building.height, kind: building.kind === "warehouse" ? "house" : building.kind };
  const rotation = "rotation" in building ? building.rotation : 0;
  const glyphCenter = villageGlyphPosition(building, center, radius, spreadX, spreadY, index, count);
  const centerX = glyphCenter.x;
  const centerY = glyphCenter.y;
  const size = 13.5 / Math.max(1, zoom);
  const height = size * 0.78;
  const strokeWidth = Math.max(0.018, 0.92 / Math.max(1, zoom));
  const roof = building.kind === "market" ? "#9a654b" : building.kind === "warehouse" ? "#806951" : "#8d5d49";
  return <g className="atlas-building-object village-house-glyph" data-map-object="building" data-building-id={building.id} transform={`translate(${centerX} ${centerY}) rotate(${rotation})`} onClick={(event) => { event.stopPropagation(); onSelect(nextBuilding); }} tabIndex={0} role="button" aria-label={building.name}>
    <rect x={-size * 0.46} y={-height * 0.18} width={size * 0.92} height={height * 0.62} rx={size * 0.08} fill="#d3b27e" stroke="#554333" strokeWidth={strokeWidth} />
    <path d={`M${-size * 0.58} ${height * 0.1}L0 ${-height * 0.56}L${size * 0.58} ${height * 0.1}Z`} fill={roof} stroke="#4b3b32" strokeWidth={strokeWidth} strokeLinejoin="round" />
  </g>;
}

