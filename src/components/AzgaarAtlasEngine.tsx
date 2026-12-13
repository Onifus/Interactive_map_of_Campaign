import { useEffect, useMemo, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import type { Building, CustomBuilding, MapStyle, Mode, Point, Settlement, ToolId, WorldData } from "../types";
import { extractAzgaarSnapshot } from "../map-engine/azgaar/bridge";
import type { AzgaarCell, AzgaarPoint, AzgaarSettlement, AzgaarSnapshot } from "../map-engine/azgaar/types";
import { makeSettlementDetail, type LocalBuilding, type SettlementDetail } from "../map-engine/detailGenerator";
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

const MAX_ZOOM = 20;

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

function biomeTone(cell: AzgaarCell, styleMode: MapStyle): string {
  if (cell.water) {
    const depth = clamp(cell.height / 20, 0, 1);
    return styleMode === "parchment" ? `rgb(${53 + depth * 20}, ${99 + depth * 22}, ${108 + depth * 20})` : `rgb(${36 + depth * 24}, ${74 + depth * 28}, ${88 + depth * 24})`;
  }
  const height = cell.height;
  const biomeShift = (cell.biome % 5) * 3;
  if (height >= 82) return `rgb(${159 + biomeShift}, ${158 + biomeShift}, ${146 + biomeShift})`;
  if (height >= 68) return `rgb(${126 + biomeShift}, ${124 + biomeShift}, ${106 + biomeShift})`;
  if (height <= 28) return `rgb(${179 + biomeShift}, ${159 + biomeShift}, ${111 + biomeShift})`;
  if (cell.biome % 7 === 1 || cell.biome % 7 === 2) return `rgb(${173 + biomeShift}, ${153 + biomeShift}, ${101 + biomeShift})`;
  return styleMode === "parchment" ? `rgb(${170 + biomeShift}, ${168 + biomeShift}, ${120 + biomeShift})` : `rgb(${117 + biomeShift}, ${135 + biomeShift}, ${100 + biomeShift})`;
}

function isForestCell(cell: AzgaarCell): boolean {
  return !cell.water && cell.height > 28 && cell.height < 72 && [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].includes(cell.biome);
}

function drawMountainRidge(context: CanvasRenderingContext2D, cell: AzgaarCell, width: number, height: number, random: () => number): void {
  const x = cell.center.x;
  const y = cell.center.y;
  const size = clamp((cell.height - 58) / 42, 0, 1) * Math.min(width, height) * 0.044;
  if (size < 3) return;
  context.save();
  context.globalAlpha = 0.18 + size / Math.min(width, height) * 2;
  context.lineWidth = Math.max(0.65, size * 0.1);
  context.lineCap = "round";
  for (let ridge = 0; ridge < 3; ridge += 1) {
    const offset = (ridge - 1) * size * 0.36;
    context.beginPath();
    context.moveTo(x - size * 1.7 + offset, y + size * 0.65);
    context.quadraticCurveTo(x - size * 0.62, y - size * (0.25 + random() * 0.45), x, y - size * (0.9 + random() * 0.35));
    context.quadraticCurveTo(x + size * 0.65, y - size * (0.2 + random() * 0.45), x + size * 1.7 + offset, y + size * 0.68);
    context.strokeStyle = ridge === 1 ? "#5d584e" : "#e4d9b8";
    context.stroke();
  }
  context.restore();
}

function drawTree(context: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number): void {
  context.save();
  context.globalAlpha = alpha;
  context.strokeStyle = "#594b3b";
  context.lineWidth = Math.max(0.55, size * 0.11);
  context.beginPath();
  context.moveTo(x, y + size * 0.8);
  context.lineTo(x, y + size * 0.05);
  context.stroke();
  context.fillStyle = "#49634d";
  context.beginPath();
  context.moveTo(x, y - size * 0.86);
  context.lineTo(x - size * 0.55, y + size * 0.1);
  context.lineTo(x + size * 0.55, y + size * 0.1);
  context.closePath();
  context.fill();
  context.fillStyle = "#6e815c";
  context.globalAlpha = alpha * 0.64;
  context.beginPath();
  context.moveTo(x, y - size * 0.62);
  context.lineTo(x - size * 0.35, y - size * 0.02);
  context.lineTo(x + size * 0.08, y - size * 0.02);
  context.closePath();
  context.fill();
  context.restore();
}

function drawTerrain(canvas: HTMLCanvasElement, snapshot: AzgaarSnapshot, styleMode: MapStyle): void {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const context = canvas.getContext("2d");
  if (!context) return;
  const scaleX = rect.width / snapshot.width;
  const scaleY = rect.height / snapshot.height;
  context.setTransform(scaleX * dpr, 0, 0, scaleY * dpr, 0, 0);
  context.clearRect(0, 0, snapshot.width, snapshot.height);
  context.fillStyle = styleMode === "parchment" ? "#4e777e" : "#1c4656";
  context.fillRect(0, 0, snapshot.width, snapshot.height);
  for (const cell of snapshot.cells) {
    const path = new Path2D();
    path.moveTo(cell.polygon[0].x, cell.polygon[0].y);
    for (const point of cell.polygon.slice(1)) path.lineTo(point.x, point.y);
    path.closePath();
    context.fillStyle = biomeTone(cell, styleMode);
    context.fill(path);
    if (!cell.water && cell.height > 48) {
      const shade = clamp((cell.height - 45) / 55, 0, 1);
      context.fillStyle = `rgba(74, 62, 52, ${0.025 + shade * 0.055})`;
      context.fill(path);
    }
  }
  const random = seededRandom(hashSeed(`${snapshot.seed}:terrain-illustration`));
  for (const cell of snapshot.cells) {
    if (cell.water) continue;
    if (cell.height > 58 && cell.index % 2 === 0) drawMountainRidge(context, cell, snapshot.width, snapshot.height, random);
    if (isForestCell(cell) && cell.index % 4 === 0) {
      const treeCount = cell.index % 12 === 0 ? 5 : 3;
      for (let tree = 0; tree < treeCount; tree += 1) {
        const angle = random() * Math.PI * 2;
        const radius = random() * 10;
        drawTree(context, cell.center.x + Math.cos(angle) * radius, cell.center.y + Math.sin(angle) * radius, 4.5 + random() * 5, 0.38);
      }
    }
  }
}

function toLegacyPoint(point: AzgaarPoint, snapshot: AzgaarSnapshot): Point {
  return { x: (point.x / snapshot.width) * 1200, y: (point.y / snapshot.height) * 800 };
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
  const panRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const wheelFrameRef = useRef<number | null>(null);
  const viewportCommitRef = useRef<number | null>(null);
  const wheelIntentRef = useRef({ clientX: 0, clientY: 0, deltaY: 0 });
  const [reloadKey, setReloadKey] = useState(0);
  const [status, setStatus] = useState<InitStatus>("app-init");
  const [error, setError] = useState("");
  const [snapshot, setSnapshot] = useState<AzgaarSnapshot | null>(null);
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, scale: 1 });
  const [selectedBuilding, setSelectedBuilding] = useState<SelectedBuildingState | null>(null);
  const [buildingName, setBuildingName] = useState("");
  const source = `/Fantasy-Map-Generator/index.html?seed=${encodeURIComponent(String(world.seed))}&from=FWS-data-engine`;

  useEffect(() => {
    setSnapshot(null);
    setError("");
    setStatus("resources");
    viewportRef.current = { x: 0, y: 0, scale: 1 };
    setViewport(viewportRef.current);
  }, [source, reloadKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage || !snapshot) return;
    const draw = (): void => drawTerrain(canvas, snapshot, styleMode);
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [snapshot, styleMode]);

  useEffect(() => () => {
    if (wheelFrameRef.current !== null) cancelAnimationFrame(wheelFrameRef.current);
    if (viewportCommitRef.current !== null) window.clearTimeout(viewportCommitRef.current);
  }, []);

  const onFrameLoad = (): void => {
    const frame = frameRef.current;
    if (!frame) return;
    let attempts = 0;
    setStatus("geography");
    const poll = (): void => {
      attempts += 1;
      const nextSnapshot = extractAzgaarSnapshot(frame);
      if (nextSnapshot && nextSnapshot.cells.length > 100 && nextSnapshot.settlements.length > 10 && nextSnapshot.rivers.length > 0 && nextSnapshot.routes.length > 0) {
        setStatus("renderer");
        setSnapshot(nextSnapshot);
        window.setTimeout(() => setStatus("editor"), 40);
        window.setTimeout(() => setStatus("ready"), 100);
        return;
      }
      if (attempts >= 150) {
        setError("Azgaar nedodal geografický datový balík FMG.pack do 18 sekund.");
        setStatus("error");
        return;
      }
      window.setTimeout(poll, 120);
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
    const clamped = { ...next, scale: clamp(next.scale, 0.72, MAX_ZOOM) };
    viewportRef.current = clamped;
    cameraRef.current?.style.setProperty("transform", `translate3d(${clamped.x}px, ${clamped.y}px, 0) scale(${clamped.scale})`);
    if (zoomReadoutRef.current) zoomReadoutRef.current.dataset.zoomLevel = clamped.scale.toFixed(2);
    if (zoomPercentRef.current) zoomPercentRef.current.textContent = `Scale ${Math.round(clamped.scale * 100)}%`;
    if (zoomLevelRef.current) zoomLevelRef.current.textContent = `Level ${Math.min(20, Math.max(0, Math.round(Math.log2(clamped.scale) * 4 + 8)))}`;
    return clamped;
  };

  const commitViewport = (next: Viewport, notify = true): void => {
    if (viewportCommitRef.current !== null) {
      window.clearTimeout(viewportCommitRef.current);
      viewportCommitRef.current = null;
    }
    stageRef.current?.classList.remove("is-camera-moving");
    const clamped = applyViewportToDom(next);
    setViewport(clamped);
    if (notify) onZoomChange(clamped.scale);
  };

  const scheduleViewportCommit = (): void => {
    if (viewportCommitRef.current !== null) window.clearTimeout(viewportCommitRef.current);
    viewportCommitRef.current = window.setTimeout(() => {
      viewportCommitRef.current = null;
      stageRef.current?.classList.remove("is-camera-moving");
      const clamped = applyViewportToDom(viewportRef.current);
      setViewport(clamped);
      onZoomChange(clamped.scale);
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
    const nextScale = clamp(viewportRef.current.scale * factor, 0.72, MAX_ZOOM);
    const next = { scale: nextScale, x: screenX - (point.x / snapshot!.width) * bounds.width * nextScale, y: screenY - (point.y / snapshot!.height) * bounds.height * nextScale };
    stage.classList.add("is-camera-moving");
    applyViewportToDom(next);
    scheduleViewportCommit();
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>): void => {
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

  const details = useMemo(() => {
    if (!snapshot) return new Map<string, SettlementDetail>();
    return new Map(snapshot.settlements.map((settlement) => [settlement.id, makeSettlementDetail(settlement, world.seed, snapshot.routes)]));
  }, [snapshot, world.seed]);
  const stageSize = stageRef.current;
  const visibleSettlements = snapshot && stageSize ? snapshot.settlements.filter((settlement) => visibleAtScale(settlement, viewport.scale) && visibleInMap(settlement, viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight)) : [];
  const visibleRivers = snapshot && stageSize ? snapshot.rivers.filter((river) => visiblePath(river.points, viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight)) : snapshot?.rivers ?? [];
  const visibleRoutes = snapshot && stageSize ? snapshot.routes.filter((route) => visiblePath(route.points, viewport, snapshot, stageSize.clientWidth, stageSize.clientHeight)) : snapshot?.routes ?? [];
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
  const stageStatus = status === "ready" ? "ready" : status === "error" ? "error" : "loading";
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
    const building: Building = { id: `manual-building-${hashSeed(`${world.seed}:${settlement.id}:${count + 1}`)}`, name: `New building ${count + 1}`, x: settlement.x + (count % 3 - 1) * 4.5, y: settlement.y + (Math.floor(count / 3) - 1) * 3.8, width: 3.4, height: 2.4, kind: "house" };
    onAddCustomBuilding(settlement.id, building);
    handleBuildingSelect(building, settlement.id);
  };

  return <section className="azgaar-atlas-engine" aria-label="Fantasy atlas map engine" data-init-status={status} data-cell-count={snapshot?.cells.length ?? 0} data-settlement-count={snapshot?.settlements.length ?? 0} data-river-count={snapshot?.rivers.length ?? 0}>
    <iframe key={`${source}:${reloadKey}`} ref={frameRef} className="azgaar-bootstrap-frame" src={source} title="Azgaar data engine" aria-hidden="true" tabIndex={-1} onLoad={onFrameLoad} />
    <div ref={stageRef} className={`atlas-map-stage is-${stageStatus}`} onWheel={handleWheel} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={finishPointerGesture} onPointerCancel={finishPointerGesture}>
      <div className="atlas-map-toolbar">
        <div className="atlas-map-title"><span className="map-stage-kicker">FANTASY ATLAS / {mode === "GM" ? "GAME MASTER" : "PLAYER"}</span><strong>Physical world map</strong><small>{snapshot ? `${snapshot.cells.length.toLocaleString("cs-CZ")} cells · ${snapshot.rivers.length} rivers · ${snapshot.settlements.length} settlements` : "Preparing geography…"}</small></div>
        <div className="atlas-tool-group" aria-label="Map tools">
          {(["select", "road", "marker", "label"] as ToolId[]).map((nextTool) => <button key={nextTool} className={tool === nextTool ? "is-active" : ""} onClick={() => onToolChange(nextTool)} title={nextTool}><Icon name={nextTool === "select" ? "crosshair" : nextTool === "road" ? "route" : nextTool === "marker" ? "pin" : "type"} size={14} /></button>)}
        </div>
      </div>
      <div ref={cameraRef} className="atlas-camera" style={{ transform: `translate3d(${viewport.x}px, ${viewport.y}px, 0) scale(${viewport.scale})` }}>
        <canvas ref={canvasRef} className="atlas-terrain-canvas" aria-hidden="true" />
        {snapshot && <svg className="atlas-vector-layer" viewBox={`0 0 ${snapshot.width} ${snapshot.height}`} preserveAspectRatio="none" role="application" aria-label="Physical fantasy atlas" onClick={handleMapClick}>
          <g className="atlas-detail-terrain">{visibleSettlements.filter((settlement) => viewport.scale < 7 || settlement.id === focusedSettlementId).map((settlement) => <SettlementLandscape key={`landscape-${settlement.id}`} settlement={settlement} detail={details.get(settlement.id)} zoom={viewport.scale} />)}</g>
          <g className="atlas-manual-layer">{world.layers.routes && world.routes.filter((route) => route.kind === "custom").map((route) => <path key={route.id} d={smoothPath(route.points.map((point) => ({ x: point.x / 1200 * snapshot.width, y: point.y / 800 * snapshot.height })))} className="atlas-manual-road" />)}{world.layers.notes && world.markers.filter((marker) => marker.id.startsWith("marker-")).map((marker) => <g key={marker.id} transform={`translate(${marker.x / 1200 * snapshot.width} ${marker.y / 800 * snapshot.height})`} className="atlas-manual-marker"><circle r="3.5" /><text x="6" y="3">{marker.label}</text></g>)}</g>
          <g className="atlas-routes">{visibleRivers.map((river) => <path key={river.id} d={smoothPath(river.points)} className="atlas-river" strokeWidth={Math.max(0.9, river.width * 4)} />)}{visibleRoutes.map((route) => <path key={route.id} d={smoothPath(route.points)} className={`atlas-road is-${route.group}`} strokeWidth={route.group === "trails" ? 0.7 : 1.25} />)}</g>
          <g className="atlas-high-zoom-vegetation">{viewport.scale > 2 && snapshot.cells.filter((cell) => isForestCell(cell) && cell.index % 5 === 0 && visibleCell(cell, viewport, snapshot, stageRef.current)).map((cell) => <TreeCluster key={`trees-${cell.id}`} cell={cell} zoom={viewport.scale} />)}</g>
          <g className="atlas-settlements">{visibleSettlements.map((settlement) => <SettlementObject key={settlement.id} settlement={settlement} detail={details.get(settlement.id)} zoom={viewport.scale} detailed={viewport.scale < 7 || settlement.id === focusedSettlementId} selected={selectedId === settlement.id} onSelect={onSelectSettlement} onOpen={focusSettlement} onSelectBuilding={(building) => handleBuildingSelect(building, settlement.id)} snapshot={snapshot} customBuildings={customBuildings} />)}</g>
        </svg>}
      </div>
      <div ref={zoomReadoutRef} className="atlas-zoom-readout" data-zoom-level={viewport.scale.toFixed(2)}><span ref={zoomPercentRef}>Scale {Math.round(viewport.scale * 100)}%</span><small ref={zoomLevelRef}>Level {Math.min(20, Math.max(0, Math.round(Math.log2(viewport.scale) * 4 + 8)))}</small></div>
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

function TreeCluster({ cell, zoom }: { cell: AzgaarCell; zoom: number }) {
  const random = seededRandom(hashSeed(`${cell.id}:trees`));
  const count = zoom > 8 ? 7 : zoom > 4 ? 4 : 2;
  return <g className="tree-cluster" opacity={clamp((zoom - 1.7) / 3, 0, 0.84)}>{Array.from({ length: count }, (_, index) => { const angle = random() * Math.PI * 2; const radius = random() * 14; const x = cell.center.x + Math.cos(angle) * radius; const y = cell.center.y + Math.sin(angle) * radius; const size = (2.5 + random() * 2.8) * (0.4 + zoom / 12); return <path key={index} d={`M${x} ${y + size}L${x - size * 0.8} ${y - size * 0.1}L${x} ${y - size}L${x + size * 0.8} ${y - size * 0.1}Z`} fill="#476148" stroke="#324a39" strokeWidth="0.45" />; })}</g>;
}

function SettlementLandscape({ settlement, detail, zoom }: { settlement: AzgaarSettlement; detail: SettlementDetail | undefined; zoom: number }) {
  if (!detail) return null;
  const opacity = clamp((zoom - 1.4) / 2.2, 0, 0.68);
  return <g className="settlement-landscape" opacity={opacity} data-settlement-landscape={settlement.id}>
    <polygon points={pointsToPath(detail.boundary)} fill={settlement.capital ? "#9d8760" : "#aa966d"} stroke="#6e5d4c" strokeWidth="0.65" />
    {detail.fields.map((field, index) => <polygon key={`field-${index}`} points={pointsToPath(field)} fill="#baa56d" opacity="0.56" stroke="#8c7853" strokeWidth="0.35" />)}
    {detail.gardens.map((garden, index) => <polygon key={`garden-${index}`} points={pointsToPath(garden)} fill="#6b7b50" opacity="0.5" stroke="#536344" strokeWidth="0.35" />)}
    {detail.primaryRoads.map((road, index) => <path key={`primary-${index}`} d={smoothPath(road)} className="settlement-primary-road" strokeWidth="2.7" />)}
    {detail.secondaryRoads.map((road, index) => <path key={`secondary-${index}`} d={smoothPath(road)} className="settlement-secondary-road" strokeWidth="1.15" />)}
  </g>;
}

function SettlementObject({ settlement, detail, zoom, detailed, selected, onSelect, onOpen, onSelectBuilding, snapshot, customBuildings }: { settlement: AzgaarSettlement; detail: SettlementDetail | undefined; zoom: number; detailed: boolean; selected: boolean; onSelect: (settlement: Settlement) => void; onOpen: (settlement: Settlement) => void; onSelectBuilding: (building: Building) => void; snapshot: AzgaarSnapshot; customBuildings: CustomBuilding[] }) {
  if (!detail) return null;
  const synthetic = syntheticSettlement(settlement, snapshot);
  const detailOpacity = clamp((zoom - 2) / 2.5, 0, 1);
  const blockOpacity = clamp((zoom - 4.5) / 2.5, 0, 0.88);
  const buildingOpacity = clamp((zoom - 7) / 3.2, 0, 1);
  const iconScale = 1 / zoom;
  const overrides = new Map(customBuildings.filter((building) => building.settlementId === settlement.id).map((building) => [building.id, building]));
  const generatedIds = new Set(detail.buildings.map((building) => building.id));
  const buildings = [...detail.buildings.map((building) => overrides.get(building.id) ?? building), ...customBuildings.filter((building) => building.settlementId === settlement.id && !generatedIds.has(building.id))];
  return <g className={`atlas-settlement-object ${selected ? "is-selected" : ""}`} data-map-object="settlement" data-settlement-id={settlement.id} onClick={(event) => { event.stopPropagation(); onSelect(synthetic); onOpen(synthetic); }}>
    {detailed && <>
      <polygon points={pointsToPath(detail.boundary)} fill="#8b704e" opacity={detailOpacity * 0.14} stroke="#c39163" strokeWidth={0.75} />
      <g opacity={blockOpacity}>{detail.blocks.map((block, index) => <polygon key={`block-${index}`} points={pointsToPath(block)} fill="#a98a61" opacity="0.45" stroke="#715b46" strokeWidth="0.5" />)}</g>
      {buildingOpacity > 0.01 && <g opacity={buildingOpacity}>{buildings.map((building) => <BuildingObject key={building.id} building={building} onSelect={onSelectBuilding} />)}</g>}
      {detail.wall && <polygon points={pointsToPath(detail.wall)} fill="none" stroke="#625242" strokeWidth={Math.max(0.65, 1.2 / Math.max(1, zoom / 3))} opacity={clamp((zoom - 4) / 3, 0, 0.8)} />}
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
    <rect x={building.x} y={building.y} width={building.width} height={building.height} rx="0.55" fill={building.kind === "keep" ? "#8c7b62" : building.kind === "market" ? "#bc8057" : "#c39d6d"} stroke="#554333" strokeWidth="0.52" />
    <path d={`M${building.x - 0.35} ${building.y}L${building.x + building.width / 2} ${building.y - building.height * 0.38}L${building.x + building.width + 0.35} ${building.y}Z`} fill={building.kind === "keep" ? "#5b5148" : "#8f5d48"} stroke="#4b3b32" strokeWidth="0.42" />
    <path d={`M${building.x + building.width * 0.2} ${building.y + building.height * 0.55}h${building.width * 0.22}`} stroke="#eed8ac" strokeWidth="0.42" opacity="0.72" />
  </g>;
}

