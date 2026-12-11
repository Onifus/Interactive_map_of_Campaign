import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import type { ForestPatch, MapStyle, MapLevel, Mode, Point, Settlement, ToolId, WorldData } from "../types";
import { Icon } from "./Icon";

interface MapCanvasProps {
  world: WorldData;
  level: MapLevel;
  selectedId: string;
  tool: ToolId;
  styleMode: MapStyle;
  mode: Mode;
  onSelectSettlement: (settlement: Settlement) => void;
  onOpenLocation: (settlement: Settlement) => void;
  onMapAction: (point: Point) => void;
  onZoomChange: (zoom: number) => void;
}

interface Viewport {
  x: number;
  y: number;
  scale: number;
}

interface CameraTransition {
  sourceViewport: Viewport;
  sourcePoint: Point;
  targetScale: number;
  startedAt: number;
}

interface TreeDetail {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  tone: number;
}

interface MountainPeak {
  x: number;
  baseY: number;
  width: number;
  height: number;
  tone: number;
}

const WORLD_WIDTH = 1200;
const WORLD_HEIGHT = 800;
const CITY_CENTER = { x: 600, y: 400 };
const LAND_PATH = "M74 225c22-93 91-143 184-149 70-6 97 48 171 43 75-6 108-57 203-38 78 15 85 80 165 80 88-1 116-62 211-28 97 35 108 126 86 205-21 73-64 107-57 183 8 77-51 136-135 132-92-4-118-40-202-18-88 23-150 91-240 70-69-16-75-84-135-104-66-22-165 4-193-73-29-79 22-150-24-218-31-45-49-54-34-85Z";

const mountainRanges: Array<{ id: string; peaks: MountainPeak[] }> = [
  {
    id: "north-ridge",
    peaks: [
      { x: 146, baseY: 360, width: 48, height: 56, tone: 0 },
      { x: 202, baseY: 356, width: 57, height: 88, tone: 1 },
      { x: 266, baseY: 348, width: 52, height: 72, tone: 2 },
      { x: 327, baseY: 362, width: 44, height: 60, tone: 1 },
      { x: 380, baseY: 356, width: 39, height: 49, tone: 0 },
    ],
  },
  {
    id: "ashen-ridge",
    peaks: [
      { x: 714, baseY: 694, width: 46, height: 58, tone: 1 },
      { x: 773, baseY: 688, width: 57, height: 91, tone: 2 },
      { x: 838, baseY: 682, width: 52, height: 72, tone: 0 },
      { x: 900, baseY: 694, width: 45, height: 56, tone: 1 },
      { x: 955, baseY: 688, width: 39, height: 45, tone: 2 },
    ],
  },
  {
    id: "eastern-spine",
    peaks: [
      { x: 788, baseY: 330, width: 44, height: 56, tone: 2 },
      { x: 842, baseY: 322, width: 58, height: 88, tone: 0 },
      { x: 910, baseY: 318, width: 66, height: 108, tone: 1 },
      { x: 982, baseY: 326, width: 54, height: 82, tone: 2 },
      { x: 1046, baseY: 338, width: 45, height: 58, tone: 0 },
    ],
  },
  {
    id: "western-foothills",
    peaks: [
      { x: 318, baseY: 544, width: 38, height: 48, tone: 1 },
      { x: 370, baseY: 536, width: 51, height: 72, tone: 0 },
      { x: 428, baseY: 530, width: 45, height: 60, tone: 2 },
      { x: 482, baseY: 540, width: 39, height: 47, tone: 1 },
    ],
  },
];

const scenicTreeClusters: Array<{ x: number; y: number; count: number; spreadX: number; spreadY: number }> = [
  { x: 420, y: 205, count: 10, spreadX: 94, spreadY: 44 },
  { x: 500, y: 470, count: 13, spreadX: 112, spreadY: 58 },
  { x: 642, y: 566, count: 11, spreadX: 126, spreadY: 52 },
  { x: 892, y: 482, count: 10, spreadX: 100, spreadY: 54 },
  { x: 1014, y: 208, count: 8, spreadX: 66, spreadY: 38 },
  { x: 640, y: 198, count: 9, spreadX: 86, spreadY: 36 },
];

function pointsToPath(points: Point[]): string {
  return points.map((point) => point.x + "," + point.y).join(" ");
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function lerp(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

function easeInOut(progress: number): number {
  const clamped = clamp(progress, 0, 1);
  return clamped < 0.5 ? 2 * clamped * clamped : 1 - Math.pow(-2 * clamped + 2, 2) / 2;
}

function hashSeed(input: string | number): number {
  const value = String(input);
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = Math.imul(state + 0x6d2b79f5, 1) >>> 0;
    let result = state;
    result = Math.imul(result ^ (result >>> 15), result | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function pointInPolygon(point: Point, polygon: Point[]): boolean {
  let inside = false;
  for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index, index += 1) {
    const currentPoint = polygon[index];
    const previousPoint = polygon[previous];
    const intersects = ((currentPoint.y > point.y) !== (previousPoint.y > point.y))
      && point.x < ((previousPoint.x - currentPoint.x) * (point.y - currentPoint.y)) / (previousPoint.y - currentPoint.y) + currentPoint.x;
    if (intersects) inside = !inside;
  }
  return inside;
}

function generateForestTrees(forest: ForestPatch, seed: number, zoom: number): TreeDetail[] {
  const random = seededRandom(hashSeed(seed + forest.id));
  const minX = Math.min(...forest.points.map((point) => point.x));
  const maxX = Math.max(...forest.points.map((point) => point.x));
  const minY = Math.min(...forest.points.map((point) => point.y));
  const maxY = Math.max(...forest.points.map((point) => point.y));
  const treeCount = Math.round(26 + clamp(zoom - 0.8, 0, 1.6) * 12);
  const trees: TreeDetail[] = [];
  let attempts = 0;

  while (trees.length < treeCount && attempts < 1200) {
    attempts += 1;
    const candidate = {
      x: minX + random() * (maxX - minX),
      y: minY + random() * (maxY - minY),
    };
    if (!pointInPolygon(candidate, forest.points)) continue;
    trees.push({
      ...candidate,
      scale: 0.72 + random() * 0.62,
      rotation: -7 + random() * 14,
      tone: Math.floor(random() * 4),
    });
  }
  return trees;
}

function generateScenicTrees(seed: number, zoom: number): TreeDetail[] {
  const trees: TreeDetail[] = [];
  const random = seededRandom(hashSeed(seed + "scenic-groves"));
  const density = zoom > 1.15 ? 1.15 : 1;
  scenicTreeClusters.forEach((cluster, clusterIndex) => {
    const count = Math.round(cluster.count * density);
    for (let index = 0; index < count; index += 1) {
      trees.push({
        x: cluster.x + (random() - 0.5) * cluster.spreadX,
        y: cluster.y + (random() - 0.5) * cluster.spreadY,
        scale: 0.46 + random() * 0.42,
        rotation: -9 + random() * 18,
        tone: Math.floor(random() * 4),
      });
    }
    if (clusterIndex % 2 === 0) {
      trees.push({
        x: cluster.x - cluster.spreadX * 0.42,
        y: cluster.y + cluster.spreadY * 0.48,
        scale: 0.36 + random() * 0.2,
        rotation: -8 + random() * 16,
        tone: Math.floor(random() * 4),
      });
    }
  });
  return trees;
}

function generateCityBlocks(settlement: Settlement | undefined, seed: number): Array<{ x: number; y: number; width: number; height: number; rotation: number }> {
  const random = seededRandom(hashSeed(seed + (settlement?.id ?? "city")));
  const blocks: Array<{ x: number; y: number; width: number; height: number; rotation: number }> = [];
  for (let index = 0; index < 58; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 82 + random() * 252;
    const width = 18 + random() * 30;
    const height = 10 + random() * 17;
    blocks.push({
      x: CITY_CENTER.x + Math.cos(angle) * radius - width / 2,
      y: CITY_CENTER.y + Math.sin(angle) * radius * 0.66 - height / 2,
      width,
      height,
      rotation: -18 + random() * 36,
    });
  }
  return blocks;
}

function generateSettlementBlocks(settlement: Settlement, seed: number): Array<{ x: number; y: number; width: number; height: number; rotation: number }> {
  const random = seededRandom(hashSeed(seed + settlement.id + "-world-city"));
  const radius = settlement.kind === "capital" ? 78 : settlement.kind === "city" ? 64 : settlement.kind === "fortress" ? 48 : 34;
  const blockCount = settlement.kind === "capital" ? 78 : settlement.kind === "city" ? 52 : settlement.kind === "fortress" ? 24 : 12;
  const blocks: Array<{ x: number; y: number; width: number; height: number; rotation: number }> = [];
  const rows = settlement.kind === "capital" ? 5 : 4;
  const columns = settlement.kind === "capital" ? 6 : 5;
  for (let row = -rows; row <= rows && blocks.length < blockCount; row += 1) {
    for (let column = -columns; column <= columns && blocks.length < blockCount; column += 1) {
      if (Math.abs(column) <= 1 && Math.abs(row) <= 1) continue;
      const xJitter = (random() - 0.5) * 7;
      const yJitter = (random() - 0.5) * 5;
      const x = settlement.x + column * (radius / columns) + xJitter;
      const y = settlement.y + row * (radius / rows) * 0.58 + yJitter;
      if (Math.hypot(x - settlement.x, (y - settlement.y) / 0.72) > radius) continue;
      const width = 4 + random() * 8;
      const height = 2.5 + random() * 5;
      blocks.push({
        x: x - width / 2,
        y: y - height / 2,
        width,
        height,
        rotation: -12 + random() * 24,
      });
    }
  }
  return blocks;
}

function levelCopy(level: MapLevel, settlementName?: string): string {
  if (level === "location") return (settlementName ?? "Settlement") + " / city plan";
  if (level === "region") return "The Crownlands";
  return "World map";
}

export function MapCanvas({
  world,
  level,
  selectedId,
  tool,
  styleMode,
  mode,
  onSelectSettlement,
  onOpenLocation,
  onMapAction,
  onZoomChange,
}: MapCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const zoomLabelRef = useRef<HTMLSpanElement>(null);
  const panRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const viewportRef = useRef<Viewport>({ x: 0, y: 0, scale: 1 });
  const committedViewportRef = useRef<Viewport>({ x: 0, y: 0, scale: 1 });
  const previousLevelRef = useRef<MapLevel>(level);
  const transitionRef = useRef<CameraTransition | null>(null);
  const wheelFrameRef = useRef<number | null>(null);
  const wheelCommitRef = useRef<number | null>(null);
  const wheelIntentRef = useRef({ clientX: 0, clientY: 0, deltaY: 0 });
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, scale: 1 });
  const [transitionProgress, setTransitionProgress] = useState<number | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const selectedSettlement = world.settlements.find((settlement) => settlement.id === selectedId);
  const isParchment = styleMode === "parchment";

  const writeSettlementDetailOpacity = (scale: number): void => {
    const detailOpacity = scale < 1.04 ? 0 : clamp((scale - 1.04) / 0.28, 0, 1);
    stageRef.current?.querySelectorAll<SVGGElement>(".settlement-detail").forEach((detail) => {
      detail.style.opacity = detail.dataset.hidden === "true" ? "0" : String(detailOpacity);
    });
    const glyphOpacity = scale >= 1.65 ? 0 : 1;
    stageRef.current?.querySelectorAll<SVGGElement>(".settlement-glyph").forEach((glyph) => {
      glyph.style.opacity = glyph.classList.contains("is-hidden-player") ? String(glyphOpacity * 0.09) : String(glyphOpacity);
      glyph.style.pointerEvents = glyphOpacity === 0 ? "none" : "auto";
    });
  };

  const writeCameraTransform = (next: Viewport): void => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (cameraRef.current && bounds) {
      const committed = committedViewportRef.current;
      const relativeScale = next.scale / committed.scale;
      const committedX = (committed.x / WORLD_WIDTH) * bounds.width;
      const committedY = (committed.y / WORLD_HEIGHT) * bounds.height;
      const nextX = (next.x / WORLD_WIDTH) * bounds.width;
      const nextY = (next.y / WORLD_HEIGHT) * bounds.height;
      const translateX = nextX - relativeScale * committedX;
      const translateY = nextY - relativeScale * committedY;
      cameraRef.current.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${relativeScale})`;
    }
    if (zoomLabelRef.current) zoomLabelRef.current.textContent = `${Math.round(next.scale * 100)}%`;
    writeSettlementDetailOpacity(next.scale);
  };

  useEffect(() => () => {
    if (wheelFrameRef.current !== null) cancelAnimationFrame(wheelFrameRef.current);
    if (wheelCommitRef.current !== null) window.clearTimeout(wheelCommitRef.current);
  }, []);

  useLayoutEffect(() => {
    if (transitionRef.current) {
      if (cameraRef.current) cameraRef.current.style.transform = "translate3d(0, 0, 0) scale(1)";
      return;
    }
    writeCameraTransform(viewportRef.current);
  }, [viewport, level, transitionKey]);

  useEffect(() => {
    const previousLevel = previousLevelRef.current;
    previousLevelRef.current = level;
    const currentViewport = viewportRef.current;

    if (level === "location" && previousLevel !== "location" && selectedSettlement) {
      transitionRef.current = {
        sourceViewport: currentViewport,
        sourcePoint: {
          x: currentViewport.x + selectedSettlement.x * currentViewport.scale,
          y: currentViewport.y + selectedSettlement.y * currentViewport.scale,
        },
        targetScale: Math.max(2.8, currentViewport.scale * 3.2),
        startedAt: performance.now(),
      };
      committedViewportRef.current = currentViewport;
      setTransitionProgress(0);
      setTransitionKey((value) => value + 1);
      return;
    }

    transitionRef.current = null;
    setTransitionProgress(null);
    const next = level === "region" ? { x: 0, y: 0, scale: 1.05 } : { x: 0, y: 0, scale: 1 };
    committedViewportRef.current = next;
    setViewport(next);
    viewportRef.current = next;
    onZoomChange(next.scale);
  }, [level, onZoomChange]);

  useEffect(() => {
    const transition = transitionRef.current;
    if (!transition) return;
    let frame = 0;
    const animate = (time: number): void => {
      const progress = clamp((time - transition.startedAt) / 780, 0, 1);
      setTransitionProgress(progress);
      onZoomChange(lerp(transition.sourceViewport.scale, transition.targetScale, easeInOut(progress)));
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        transitionRef.current = null;
        setTransitionProgress(null);
        const next = { x: 0, y: 0, scale: 1 };
        committedViewportRef.current = next;
        setViewport(next);
        viewportRef.current = next;
        onZoomChange(1);
      }
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [onZoomChange, transitionKey]);

  const screenToMap = (clientX: number, clientY: number): Point => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return { x: 600, y: 400 };
    const currentViewport = viewportRef.current;
    const svgX = ((clientX - bounds.left) / bounds.width) * WORLD_WIDTH;
    const svgY = ((clientY - bounds.top) / bounds.height) * WORLD_HEIGHT;
    return {
      x: clamp((svgX - currentViewport.x) / currentViewport.scale, 0, WORLD_WIDTH),
      y: clamp((svgY - currentViewport.y) / currentViewport.scale, 0, WORLD_HEIGHT),
    };
  };

  const updateViewport = (next: Viewport): void => {
    const clamped = { ...next, scale: clamp(next.scale, 0.55, 4.8) };
    committedViewportRef.current = clamped;
    viewportRef.current = clamped;
    writeCameraTransform(clamped);
    setViewport(clamped);
    onZoomChange(clamped.scale);
  };

  const updateViewportFromWheel = (next: Viewport): void => {
    const clamped = { ...next, scale: clamp(next.scale, 0.55, 4.8) };
    viewportRef.current = clamped;
    writeCameraTransform(clamped);

    if (wheelCommitRef.current !== null) window.clearTimeout(wheelCommitRef.current);
    wheelCommitRef.current = window.setTimeout(() => {
      const finalViewport = viewportRef.current;
      committedViewportRef.current = finalViewport;
      writeCameraTransform(finalViewport);
      setViewport(finalViewport);
      onZoomChange(finalViewport.scale);
      wheelCommitRef.current = null;
    }, 90);
  };

  const zoomAround = (clientX: number, clientY: number, direction: number, fromWheel = false): void => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds || transitionProgress !== null) return;
    const mapPoint = screenToMap(clientX, clientY);
    const screenX = ((clientX - bounds.left) / bounds.width) * WORLD_WIDTH;
    const screenY = ((clientY - bounds.top) / bounds.height) * WORLD_HEIGHT;
    const currentViewport = viewportRef.current;
    const nextScale = clamp(currentViewport.scale * direction, 0.55, 4.8);

    const nextViewport = {
      scale: nextScale,
      x: screenX - mapPoint.x * nextScale,
      y: screenY - mapPoint.y * nextScale,
    };
    if (fromWheel) updateViewportFromWheel(nextViewport);
    else updateViewport(nextViewport);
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
      const direction = clamp(Math.pow(1.0016, -deltaY), 0.86, 1.18);
      zoomAround(intent.clientX, intent.clientY, direction, true);
    });
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.button !== 0 || tool !== "select" || transitionProgress !== null) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("button, input, textarea, .minimap, .map-stage-header")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (!panRef.current || panRef.current.pointerId !== event.pointerId || transitionProgress !== null) return;
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const dx = ((event.clientX - panRef.current.x) / bounds.width) * WORLD_WIDTH;
    const dy = ((event.clientY - panRef.current.y) / bounds.height) * WORLD_HEIGHT;
    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    setViewport((previous) => {
      const next = { ...previous, x: previous.x + dx, y: previous.y + dy };
      viewportRef.current = next;
      return next;
    });
  };

  const handlePointerUp = (): void => {
    panRef.current = null;
  };

  const handleMapClick = (event: MouseEvent<SVGSVGElement>): void => {
    if (tool !== "select" && transitionProgress === null) onMapAction(screenToMap(event.clientX, event.clientY));
  };

  const handleZoomButton = (direction: number): void => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    zoomAround(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, direction);
  };

  const landFill = isParchment ? "#e1d3ad" : "#cdbf94";
  const labelFill = isParchment ? "#4c4539" : "#514c3f";
  const transition = transitionRef.current;
  const easedProgress = transitionProgress === null ? 0 : easeInOut(transitionProgress);
  const transitionWorldTransform = transition
    ? {
        x: lerp(transition.sourceViewport.x, CITY_CENTER.x - (selectedSettlement?.x ?? 600) * transition.targetScale, easedProgress),
        y: lerp(transition.sourceViewport.y, CITY_CENTER.y - (selectedSettlement?.y ?? 400) * transition.targetScale, easedProgress),
        scale: lerp(transition.sourceViewport.scale, transition.targetScale, easedProgress),
      }
    : null;
  const transitionCityScale = lerp(0.07, 1, easedProgress);
  const transitionCityTransform = transition
    ? {
        x: lerp(transition.sourcePoint.x - CITY_CENTER.x * 0.07, 0, easedProgress),
        y: lerp(transition.sourcePoint.y - CITY_CENTER.y * 0.07, 0, easedProgress),
      }
    : null;

  return (
    <div
      className={`map-stage ${tool === "select" ? "is-selecting" : "is-drawing"}${transitionProgress !== null ? " is-transitioning" : ""}`}
      ref={stageRef}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="map-stage-header">
        <div>
          <span className="map-stage-kicker">Atlas / {mode === "GM" ? "Game Master view" : "Player view"}</span>
          <strong>{levelCopy(level, selectedSettlement?.name)}</strong>
        </div>
        <div className="map-stage-meta">
          <span className="live-dot" /> {world.name}
        </div>
      </div>

      <div className="map-camera" ref={cameraRef}>
        <svg className="map-svg" viewBox="0 0 1200 800" preserveAspectRatio="none" role="application" aria-label="Interactive fantasy world map" onClick={handleMapClick}>
        <defs>
          <linearGradient id="ocean" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor={isParchment ? "#b8c5bd" : "#456d73"} />
            <stop offset="0.55" stopColor={isParchment ? "#a5b9b5" : "#365b63"} />
            <stop offset="1" stopColor={isParchment ? "#8ea6a7" : "#284850"} />
          </linearGradient>
          <linearGradient id="land" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor={landFill} />
            <stop offset="1" stopColor={isParchment ? "#c9b78c" : "#b79a6c"} />
          </linearGradient>
          <linearGradient id="mountain-snow" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f4e8c6" />
            <stop offset="1" stopColor="#b8b099" />
          </linearGradient>
          <pattern id="paper-grain" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="5" r="0.9" fill="#584f3e" opacity="0.18" />
            <circle cx="18" cy="18" r="0.7" fill="#584f3e" opacity="0.16" />
            <circle cx="28" cy="11" r="0.45" fill="#efe2bd" opacity="0.24" />
            <path d="M2 25h10M23 7h6M10 14h4" stroke="#584f3e" strokeWidth="0.7" opacity="0.1" />
          </pattern>
          <pattern id="water-grain" width="70" height="46" patternUnits="userSpaceOnUse">
            <path d="M4 13c14-7 27 7 42 0s24 1 32 5M-10 34c18-8 31 5 48-1s25 0 42 5" fill="none" stroke="#b4c6bd" strokeWidth="1" opacity="0.15" />
            <circle cx="18" cy="26" r="1" fill="#d5d4bd" opacity="0.15" />
            <circle cx="58" cy="7" r="0.8" fill="#142f38" opacity="0.16" />
          </pattern>
          <pattern id="terrain-grain" width="120" height="90" patternUnits="userSpaceOnUse">
            <path d="M4 28c21-13 39 9 61-1s37-6 55 4M-12 69c22-13 41 8 64-2s39-5 65 6" fill="none" stroke="#795f47" strokeWidth="1.1" opacity="0.17" />
            <path d="M18 45c16-7 26 6 42 0M78 20c11-5 18 2 28 0" fill="none" stroke="#f1dfb8" strokeWidth="1" opacity="0.18" />
          </pattern>
          <clipPath id="land-clip">
            <path d={LAND_PATH} />
          </clipPath>
          <filter id="map-vignette" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="paper-noise" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="11" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="table" tableValues="0 0.16" />
            </feComponentTransfer>
          </filter>
          <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#25323c" floodOpacity="0.2" />
          </filter>
        </defs>

        <rect width="1200" height="800" fill="url(#ocean)" />
        <rect width="1200" height="800" fill="url(#water-grain)" opacity={isParchment ? "0.7" : "1"} />
        {transitionProgress !== null && transition && transitionCityTransform && transitionWorldTransform ? (
          <>
            <g transform={`translate(${transitionWorldTransform.x} ${transitionWorldTransform.y}) scale(${transitionWorldTransform.scale})`} opacity={Math.max(0, 1 - easedProgress * 1.15)}>
              <WorldScene world={world} selectedId={selectedId} labelFill={labelFill} mode={mode} onSelectSettlement={onSelectSettlement} onOpenLocation={onOpenLocation} />
            </g>
            <g transform={`translate(${transitionCityTransform.x} ${transitionCityTransform.y}) scale(${transitionCityScale})`} opacity={Math.min(1, easedProgress * 1.3)}>
              <LocationMap settlement={selectedSettlement} labelFill={labelFill} worldSeed={world.seed} />
            </g>
          </>
        ) : (
          <g transform={`translate(${viewport.x} ${viewport.y}) scale(${viewport.scale})`}>
            {level === "location" ? (
              <LocationMap settlement={selectedSettlement} labelFill={labelFill} worldSeed={world.seed} />
            ) : (
              <WorldScene world={world} selectedId={selectedId} labelFill={labelFill} mode={mode} onSelectSettlement={onSelectSettlement} onOpenLocation={onOpenLocation} />
            )}
          </g>
        )}
        </svg>
      </div>

      <div className="map-controls">
        <button className="map-control-button" onClick={() => handleZoomButton(1.15)} title="Přiblížit"><Icon name="plus" size={16} /></button>
        <span className="map-zoom-label" ref={zoomLabelRef}>{Math.round(viewport.scale * 100)}%</span>
        <button className="map-control-button" onClick={() => handleZoomButton(0.87)} title="Oddálit"><Icon name="minus" size={16} /></button>
        <button className="map-control-button" onClick={() => updateViewport({ x: 0, y: 0, scale: 1 })} title="Vycentrovat"><Icon name="crosshair" size={16} /></button>
      </div>

      <div className="map-compass" aria-label="Compass">
        <Icon name="compass" size={25} />
        <span>N</span>
      </div>

      <MiniMap world={world} selectedId={selectedId} />
    </div>
  );
}

interface WorldSceneProps {
  world: WorldData;
  selectedId: string;
  labelFill: string;
  mode: Mode;
  onSelectSettlement: (settlement: Settlement) => void;
  onOpenLocation: (settlement: Settlement) => void;
}

function WorldScene({ world, selectedId, labelFill, mode, onSelectSettlement, onOpenLocation }: WorldSceneProps) {
  const densityZoom = 1.15;
  const treeDetail = true;
  const scenicTrees = useMemo(() => generateScenicTrees(world.seed, densityZoom), [world.seed, densityZoom]);
  return (
    <>
      {world.layers.terrain && (
        <>
          <path d={LAND_PATH} fill="url(#land)" stroke="#3b4e4c" strokeWidth="7" opacity="0.33" filter="url(#soft-shadow)" />
          <path d={LAND_PATH} fill="url(#land)" stroke="#715b43" strokeWidth="2.3" />
          <path d={LAND_PATH} fill="url(#paper-grain)" opacity="0.78" />
          <path d={LAND_PATH} fill="url(#terrain-grain)" opacity="0.66" />
          <path d={LAND_PATH} fill="none" stroke="#d08a54" strokeWidth="3.5" opacity="0.55" />
          <g clipPath="url(#land-clip)" fill="none" stroke="#8b7453" strokeWidth="1.25" opacity="0.33">
            <path d="M88 228c96-44 172-26 228 15 67 49 126 48 186 17 75-38 141-24 202 20 66 47 126 45 212 1 77-39 155-27 252 25" />
            <path d="M76 258c96-37 164-18 223 20 66 43 133 55 194 24 74-38 141-18 204 21 70 42 129 36 210 3 82-33 155-19 241 27" />
            <path d="M120 487c71-33 141-21 199 22 70 52 131 68 199 43 74-28 139-22 202 17 70 44 131 43 209 13 83-32 157-19 250 27" />
            <path d="M126 523c70-28 134-13 195 29 72 50 135 70 204 46 73-25 139-19 201 17 75 44 141 41 211 12 80-33 152-26 246 15" />
            <path d="M488 90c-43 50-37 96 10 126 42 27 47 72 18 115-27 40-19 78 22 109" />
            <path d="M522 86c-38 51-29 89 12 118 39 28 44 65 20 106-26 44-21 89 22 122" />
          </g>
          <g clipPath="url(#land-clip)">
            <path d="M96 328c98-56 204-36 278 18 57 42 122 42 188 3 79-47 145-28 211 13 74 47 145 38 231-9l74 70c-101 39-190 51-276 9-81-39-135-42-210 1-87 50-160 45-231-8-69-51-153-58-265-2Z" fill="#8a9b70" opacity="0.11" />
            <path d="M600 93c94 37 139 83 145 144 7 70-35 104-17 163 22 70 95 92 197 73 69-12 121 2 170 46l-80 115c-80-48-165-55-236-27-86 34-156 5-196-49-34-47-21-99 11-147 39-58 45-119 6-188Z" fill="#b27458" opacity="0.08" />
          </g>
          <g opacity="0.55" fill="none" stroke="#e1c38c" strokeWidth="1">
            <path d="M155 292c51-21 91-14 129 9M182 306c43-15 75-10 108 8M966 430c45-20 87-20 126-4M948 448c52-20 96-18 145 1" />
          </g>
          {scenicTrees.map((tree, index) => <TreeGlyph key={`scenic-tree-${index}`} tree={tree} color={["#4d6c51", "#5c7955", "#3e604e", "#6e835d"][tree.tone]} detailed={treeDetail} />)}
          <MountainLayer detailed={treeDetail} />
          {world.forests.map((forest) => <ForestPatchView key={forest.id} forest={forest} seed={world.seed} densityZoom={densityZoom} detailed={treeDetail} />)}
          <MapCartouche worldName={world.name} />
        </>
      )}

      {world.layers.states && (
        <g fill="none" stroke="#9c664d" strokeWidth="1.6" strokeDasharray="7 7" opacity="0.7">
          <path d="M370 108c12 75 4 131 42 204 29 57 29 123 12 203" />
          <path d="M635 91c-18 83-42 149-35 235 5 62 45 102 81 153" />
          <path d="M840 142c-65 74-100 128-99 223 1 77 33 129 65 197" />
        </g>
      )}

      {world.layers.labels && (
        <g fill={labelFill} fontFamily="Georgia, serif" fontSize="19" letterSpacing="3" opacity="0.8">
          <text x="202" y="126">NORTHREACH</text>
          <text x="562" y="170">THE CROWNLANDS</text>
          <text x="752" y="620">ASHEN VALE</text>
          <text x="960" y="92" fontSize="13" letterSpacing="2">THE EASTERN SEA</text>
        </g>
      )}

      {world.layers.routes && world.routes.map((route) => (
        <g key={route.id}>
          <polyline points={pointsToPath(route.points)} fill="none" stroke={route.kind === "river" ? "#477f9b" : "#9b684e"} strokeWidth={route.kind === "river" ? 3.5 : route.kind === "trade" ? 4 : 2.4} strokeDasharray={route.kind === "river" || route.kind === "trade" ? "none" : "10 5"} opacity={route.kind === "river" ? 0.72 : 0.9} strokeLinecap="round" strokeLinejoin="round" />
          {route.kind === "trade" && <circle cx="650" cy="300" r="4" fill="#bd774f" />}
        </g>
      ))}

      {world.layers.places && world.settlements.map((settlement) => (
        <SettlementDetailLayer key={`detail-${settlement.id}`} settlement={settlement} seed={world.seed} selected={selectedId === settlement.id} labelFill={labelFill} hidden={mode === "Player" && settlement.id === "blackglass"} />
      ))}

      {world.layers.places && world.markers.map((marker) => (
        <g key={marker.id} transform={`translate(${marker.x} ${marker.y})`} className="map-marker">
          <circle r="9" fill="#273c45" stroke="#e6d9bb" strokeWidth="1.5" />
          <path d={marker.kind === "cave" ? "M-4 3 0-5 5 3" : marker.kind === "ruin" ? "M-5 4V-3h3v3h4v-3h3v7Z" : "M0-6 2 0 7 2 2 4 0 9-2 4-7 2-2 0Z"} fill="#d8c49b" />
          {world.layers.labels && <text x="14" y="5" fill={labelFill} fontSize="12" fontFamily="ui-sans-serif" letterSpacing="0.3">{marker.label}</text>}
        </g>
      ))}

      {world.layers.places && world.settlements.map((settlement) => (
        <SettlementGlyph key={settlement.id} settlement={settlement} selected={selectedId === settlement.id} labelFill={labelFill} onSelect={onSelectSettlement} onOpen={onOpenLocation} disabled={mode === "Player" && settlement.id === "blackglass"} />
      ))}
    </>
  );
}

interface SettlementDetailLayerProps {
  settlement: Settlement;
  seed: number;
  selected: boolean;
  labelFill: string;
  hidden: boolean;
}

function SettlementDetailLayer({ settlement, seed, selected, labelFill, hidden }: SettlementDetailLayerProps) {
  const blocks = useMemo(() => selected ? generateSettlementBlocks(settlement, seed) : [], [settlement, seed, selected]);

  const footprint = settlement.kind === "capital" ? 82 : settlement.kind === "city" ? 68 : settlement.kind === "fortress" ? 50 : 36;
  const fill = settlement.kind === "capital" ? "#b67b59" : settlement.kind === "city" ? "#9b795a" : "#8a8064";
  const riverPath = `M${settlement.x - footprint * 1.35} ${settlement.y + footprint * 0.94}C${settlement.x - footprint * 0.75} ${settlement.y + footprint * 0.34} ${settlement.x + footprint * 0.22} ${settlement.y + footprint * 0.34} ${settlement.x + footprint * 1.35} ${settlement.y - footprint * 0.98}`;

  return (
    <g className="settlement-detail" data-hidden={hidden ? "true" : "false"} opacity={hidden ? 0 : 1} pointerEvents="none">
      <ellipse cx={settlement.x} cy={settlement.y} rx={footprint * 1.24} ry={footprint * 0.84} fill="#d5bf90" opacity="0.9" stroke="#6e5948" strokeWidth="1.7" strokeDasharray="5 5" />
      <ellipse cx={settlement.x} cy={settlement.y} rx={footprint * 0.92} ry={footprint * 0.66} fill={fill} opacity="0.18" stroke="#735947" strokeWidth="1.2" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx={settlement.x} cy={settlement.y} rx={footprint * 0.78} ry={footprint * 0.51} stroke="#896950" strokeWidth="3.2" opacity="0.54" />
        <ellipse cx={settlement.x} cy={settlement.y} rx={footprint * 0.46} ry={footprint * 0.3} stroke="#896950" strokeWidth="2.4" opacity="0.5" />
        <g stroke="#80604c" strokeWidth="6" opacity="0.27">
          <path d={`M${settlement.x - footprint * 1.18} ${settlement.y - footprint * 0.08}C${settlement.x - footprint * 0.64} ${settlement.y - footprint * 0.02} ${settlement.x - footprint * 0.38} ${settlement.y + footprint * 0.03} ${settlement.x} ${settlement.y}`} />
          <path d={`M${settlement.x} ${settlement.y}C${settlement.x + footprint * 0.36} ${settlement.y - footprint * 0.06} ${settlement.x + footprint * 0.7} ${settlement.y - footprint * 0.02} ${settlement.x + footprint * 1.18} ${settlement.y - footprint * 0.16}`} />
          <path d={`M${settlement.x - footprint * 0.08} ${settlement.y - footprint * 0.98}C${settlement.x - footprint * 0.04} ${settlement.y - footprint * 0.58} ${settlement.x} ${settlement.y - footprint * 0.28} ${settlement.x} ${settlement.y}`} />
          <path d={`M${settlement.x} ${settlement.y}C${settlement.x + footprint * 0.02} ${settlement.y + footprint * 0.35} ${settlement.x + footprint * 0.08} ${settlement.y + footprint * 0.68} ${settlement.x + footprint * 0.16} ${settlement.y + footprint * 0.98}`} />
          <path d={`M${settlement.x - footprint * 0.82} ${settlement.y - footprint * 0.62}C${settlement.x - footprint * 0.44} ${settlement.y - footprint * 0.38} ${settlement.x - footprint * 0.22} ${settlement.y - footprint * 0.16} ${settlement.x} ${settlement.y}`} />
          <path d={`M${settlement.x} ${settlement.y}C${settlement.x + footprint * 0.25} ${settlement.y + footprint * 0.18} ${settlement.x + footprint * 0.48} ${settlement.y + footprint * 0.43} ${settlement.x + footprint * 0.82} ${settlement.y + footprint * 0.62}`} />
        </g>
        <g stroke="#d8bd8c" strokeWidth="2.4" opacity="0.92">
          <path d={`M${settlement.x - footprint * 1.18} ${settlement.y - footprint * 0.08}C${settlement.x - footprint * 0.64} ${settlement.y - footprint * 0.02} ${settlement.x - footprint * 0.38} ${settlement.y + footprint * 0.03} ${settlement.x} ${settlement.y}`} />
          <path d={`M${settlement.x} ${settlement.y}C${settlement.x + footprint * 0.36} ${settlement.y - footprint * 0.06} ${settlement.x + footprint * 0.7} ${settlement.y - footprint * 0.02} ${settlement.x + footprint * 1.18} ${settlement.y - footprint * 0.16}`} />
          <path d={`M${settlement.x - footprint * 0.08} ${settlement.y - footprint * 0.98}C${settlement.x - footprint * 0.04} ${settlement.y - footprint * 0.58} ${settlement.x} ${settlement.y - footprint * 0.28} ${settlement.x} ${settlement.y}`} />
          <path d={`M${settlement.x} ${settlement.y}C${settlement.x + footprint * 0.02} ${settlement.y + footprint * 0.35} ${settlement.x + footprint * 0.08} ${settlement.y + footprint * 0.68} ${settlement.x + footprint * 0.16} ${settlement.y + footprint * 0.98}`} />
          <path d={`M${settlement.x - footprint * 0.82} ${settlement.y - footprint * 0.62}C${settlement.x - footprint * 0.44} ${settlement.y - footprint * 0.38} ${settlement.x - footprint * 0.22} ${settlement.y - footprint * 0.16} ${settlement.x} ${settlement.y}`} />
          <path d={`M${settlement.x} ${settlement.y}C${settlement.x + footprint * 0.25} ${settlement.y + footprint * 0.18} ${settlement.x + footprint * 0.48} ${settlement.y + footprint * 0.43} ${settlement.x + footprint * 0.82} ${settlement.y + footprint * 0.62}`} />
        </g>
      </g>
      <path d={riverPath} fill="none" stroke="#6f929b" strokeWidth="3.2" opacity="0.75" strokeLinecap="round" />
      {blocks.map((block, index) => (
        <g key={`${settlement.id}-district-${index}`} transform={`rotate(${block.rotation} ${block.x + block.width / 2} ${block.y + block.height / 2})`} opacity="0.82">
          <rect x={block.x} y={block.y} width={block.width} height={block.height} rx="1.5" fill="#d5bc8d" stroke="#765d4a" strokeWidth="0.9" />
          <path d={`M${block.x + 2} ${block.y + block.height * 0.62}h${Math.max(3, block.width - 4)}`} stroke="#9b755a" strokeWidth="0.8" />
          <path d={`M${block.x + block.width * 0.16} ${block.y}l${block.width * 0.34} -${block.height * 0.55} ${block.width * 0.34} ${block.height * 0.55}Z`} fill={index % 4 === 0 ? "#b7785c" : "#a77058"} stroke="#765344" strokeWidth="0.65" />
        </g>
      ))}
      <g transform={`translate(${settlement.x} ${settlement.y})`}>
        <circle r={settlement.kind === "capital" ? 10 : 7} fill="#e2c99a" stroke="#684f40" strokeWidth="1.1" />
        <path d={settlement.kind === "capital" ? "M-6 3h12M-4 1h8M-3-5h6v6h-6Z" : "M-4 3h8M-3-4h6v7h-6Z"} fill="none" stroke="#6c4d3e" strokeWidth="1.1" />
      </g>
      {selected && <ellipse cx={settlement.x} cy={settlement.y} rx={footprint * 1.34} ry={footprint * 0.94} fill="none" stroke="#e0a16c" strokeWidth="1.6" strokeDasharray="7 5" />}
      <text x={settlement.x + footprint * 1.35} y={settlement.y + 4} fill={labelFill} fontSize={settlement.kind === "capital" ? "16" : "13"} fontFamily="Georgia, serif">{settlement.name}</text>
    </g>
  );
}

function MapCartouche({ worldName }: { worldName: string }) {
  return (
    <g className="map-cartouche" transform="translate(88 72)">
      <path d="M0 10 18 2h214l18 8-8 17 8 17-18 8H18L0 44l8-17Z" fill="#e3cea0" opacity="0.92" stroke="#6e553c" strokeWidth="1.7" />
      <path d="M22 10h202M22 44h202" stroke="#9b704d" strokeWidth="1" opacity="0.62" />
      <path d="M18 7 28 1v12L18 19ZM230 7l-10-6v12l10 6Z" fill="#c79b6a" stroke="#6e553c" strokeWidth="1" />
      <text x="30" y="34" fill="#4b4033" fontFamily="Georgia, serif" fontSize="25" letterSpacing="2.4">{worldName.toUpperCase()}</text>
      <path d="M96 45h56" stroke="#6e553c" strokeWidth="1" opacity="0.8" />
      <path d="M123 42l3-4 3 4-3 4Z" fill="#6e553c" />
    </g>
  );
}

const ForestPatchView = memo(function ForestPatchView({ forest, seed, densityZoom, detailed }: { forest: ForestPatch; seed: number; densityZoom: number; detailed: boolean }) {
  const trees = useMemo(() => generateForestTrees(forest, seed, densityZoom), [forest, seed, densityZoom]);
  const forestColors = ["#486b54", "#52775a", "#5f7c5d", "#3f624f"];
  return (
    <g className="forest-patch" opacity="0.94">
      <polygon points={pointsToPath(forest.points)} fill="#3e664e" opacity="0.18" stroke="#3b604b" strokeWidth="2" />
      <polygon points={pointsToPath(forest.points)} fill="url(#terrain-grain)" opacity="0.2" />
      <polyline points={pointsToPath(forest.points.slice(0, 4))} fill="none" stroke="#779069" strokeWidth="1.3" opacity="0.52" strokeDasharray="4 8" />
      {trees.map((tree, index) => <TreeGlyph key={`${forest.id}-tree-${index}`} tree={tree} color={forestColors[tree.tone]} detailed={detailed} />)}
    </g>
  );
});

const TreeGlyph = memo(function TreeGlyph({ tree, color, detailed }: { tree: TreeDetail; color: string; detailed: boolean }) {
  return (
    <g transform={`translate(${tree.x} ${tree.y}) rotate(${tree.rotation}) scale(${tree.scale})`} className="tree-glyph">
      <ellipse cx="1" cy="15" rx="13" ry="4" fill="#29483d" opacity="0.26" />
      <path d="M-2 8h4v11h-4Z" fill="#6a513e" />
      <path d="M0-20C-5-19-7-13-5-10c-7 0-10 5-7 9-5 2-4 8 2 9h20c5-2 3-7-1-9 4-5 0-9-5-9 1-5-1-9-4-10Z" fill="#2e4e41" opacity="0.38" transform="translate(2 2)" />
      <path d="M0-20C-5-19-7-13-5-10c-7 0-10 5-7 9-5 2-4 8 2 9h20c5-2 3-7-1-9 4-5 0-9-5-9 1-5-1-9-4-10Z" fill={color} stroke="#365241" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M-1-14c-3 1-4 4-2 6-4 1-6 4-4 6 2 2 6 2 9 1 4 2 8 1 8-2 0-2-2-4-5-5 2-3 0-6-3-7Z" fill="#7f986c" opacity="0.58" />
      {detailed && <path d="M-8-4c4 1 9 1 15-1M-10 2c5 1 10 1 17-1M-5 7c3 1 7 1 11 0" stroke="#b7bd82" strokeWidth="1.25" opacity="0.58" strokeLinecap="round" />}
    </g>
  );
});

const MountainLayer = memo(function MountainLayer({ detailed }: { detailed: boolean }) {
  return (
    <g className="mountain-layer" opacity="0.88">
      {mountainRanges.map((range) => (
        <g key={range.id}>
          <path d={`M${range.peaks[0].x - range.peaks[0].width} ${range.peaks[0].baseY + 10} ${range.peaks.map((peak) => `L${peak.x} ${peak.baseY - peak.height}L${peak.x + peak.width} ${peak.baseY}`).join(" ")}L${range.peaks[range.peaks.length - 1].x + range.peaks[range.peaks.length - 1].width} ${range.peaks[range.peaks.length - 1].baseY + 10}Z`} fill="#777365" opacity="0.2" stroke="#665f51" strokeWidth="3" />
          {range.peaks.map((peak, index) => {
            const left = peak.x - peak.width;
            const right = peak.x + peak.width;
            const peakY = peak.baseY - peak.height;
            const shadow = ["#777566", "#66736b", "#817968"][peak.tone];
            return (
              <g key={`${range.id}-${index}`}>
                <path d={`M${left} ${peak.baseY}L${peak.x} ${peakY}L${right} ${peak.baseY}Z`} fill={shadow} opacity="0.57" stroke="#666457" strokeWidth="1.4" />
                <path d={`M${peak.x} ${peakY}L${peak.x - peak.width * 0.34} ${peak.baseY - peak.height * 0.38}L${peak.x - peak.width * 0.09} ${peak.baseY - peak.height * 0.48}L${peak.x + peak.width * 0.05} ${peak.baseY - peak.height * 0.23}L${peak.x + peak.width * 0.36} ${peak.baseY - peak.height * 0.42}Z`} fill="url(#mountain-snow)" opacity="0.73" />
                <path d={`M${peak.x} ${peakY}L${peak.x + peak.width * 0.24} ${peak.baseY - peak.height * 0.2}L${peak.x + peak.width * 0.68} ${peak.baseY}M${peak.x} ${peakY}L${peak.x - peak.width * 0.2} ${peak.baseY - peak.height * 0.18}L${peak.x - peak.width * 0.68} ${peak.baseY}`} fill="none" stroke="#4f5b57" strokeWidth="1.2" opacity="0.64" />
                {detailed && <path d={`M${left + 6} ${peak.baseY - peak.height * 0.12}L${peak.x - peak.width * 0.16} ${peak.baseY - peak.height * 0.03}M${peak.x + peak.width * 0.15} ${peak.baseY - peak.height * 0.03}L${right - 6} ${peak.baseY - peak.height * 0.12}`} fill="none" stroke="#c6b995" strokeWidth="1.2" opacity="0.58" />}
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
});

interface SettlementGlyphProps {
  settlement: Settlement;
  selected: boolean;
  labelFill: string;
  disabled: boolean;
  onSelect: (settlement: Settlement) => void;
  onOpen: (settlement: Settlement) => void;
}

function SettlementGlyph({ settlement, selected, labelFill, disabled, onSelect, onOpen }: SettlementGlyphProps) {
  const color = settlement.kind === "capital" ? "#c7794e" : settlement.kind === "fortress" ? "#536b75" : "#8a6c58";
  const radius = settlement.kind === "capital" ? 12 : settlement.kind === "city" ? 9 : 7;
  return (
    <g transform={`translate(${settlement.x} ${settlement.y})`} className={`settlement-glyph ${selected ? "is-selected" : ""}${disabled ? " is-hidden-player" : ""}`} onClick={(event) => { event.stopPropagation(); if (!disabled) onSelect(settlement); }} onDoubleClick={(event) => { event.stopPropagation(); if (!disabled) onOpen(settlement); }}>
      {selected && <circle r={radius + 9} fill="none" stroke="#e0a16c" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.9" />}
      <circle r={radius + 3} fill="#e7d8b8" opacity="0.92" />
      <circle r={radius} fill={color} stroke="#3b4141" strokeWidth="1.6" />
      {settlement.kind === "capital" && <path d="M-5 1h10M-3-3h6M-2-6h4v3h-4Z" fill="none" stroke="#f6e8c7" strokeWidth="1.2" />}
      {settlement.kind !== "capital" && <path d="M-4 3v-6h8v6M-5 3h10" fill="none" stroke="#f6e8c7" strokeWidth="1.2" />}
      <text x="17" y="4" fill={labelFill} fontSize={settlement.kind === "capital" ? "16" : "13"} fontFamily="Georgia, serif" letterSpacing={settlement.kind === "capital" ? "0.5" : "0.2"}>{settlement.name}</text>
      {settlement.kind === "capital" && <text x="17" y="19" fill={labelFill} opacity="0.7" fontSize="9" fontFamily="ui-sans-serif" letterSpacing="1.3">CAPITAL</text>}
    </g>
  );
}

interface LocationMapProps {
  settlement?: Settlement;
  labelFill: string;
  worldSeed: number;
}

function LocationMap({ settlement, labelFill, worldSeed }: LocationMapProps) {
  const buildings = settlement?.buildings ?? [];
  const blocks = useMemo(() => generateCityBlocks(settlement, worldSeed), [settlement, worldSeed]);
  const cityName = settlement?.name ?? "Settlement";
  return (
    <g className="city-plan">
      <rect x="50" y="42" width="1100" height="716" rx="24" fill="#d8c49b" stroke="#5d574b" strokeWidth="3" />
      <rect x="58" y="50" width="1084" height="700" rx="18" fill="url(#paper-grain)" opacity="0.58" />
      <rect x="58" y="50" width="1084" height="700" rx="18" fill="url(#terrain-grain)" opacity="0.32" />
      <path d="M52 112C214 78 326 130 440 92s250-42 352 12c134 70 216 24 356 44v-106H52Z" fill="#9eb2ae" opacity="0.34" />
      <path d="M80 664C280 602 380 688 540 620s314-32 570 30v104H80Z" fill="#9eaa85" opacity="0.24" />
      <path d="M78 172c177-48 303-7 441-26 174-24 338-19 565 35M86 594c176-39 298-12 441-27 188-19 343-10 581 35" fill="none" stroke="#8f7658" strokeWidth="1.4" opacity="0.22" />
      <path d="M118 688C276 596 388 628 498 548s173-148 270-224c88-69 175-84 328-155" fill="none" stroke="#6e8c97" strokeWidth="54" opacity="0.24" />
      <path d="M118 688C276 596 388 628 498 548s173-148 270-224c88-69 175-84 328-155" fill="none" stroke="#6b8793" strokeWidth="16" opacity="0.74" />
      <path d="M118 688C276 596 388 628 498 548s173-148 270-224c88-69 175-84 328-155" fill="none" stroke="#d5c6a2" strokeWidth="2" opacity="0.78" />
      <path d="M150 535c165-65 280-45 397-130s178-149 290-168c89-15 164-12 246 10" fill="none" stroke="#b48768" strokeWidth="24" opacity="0.36" />
      <path d="M150 535c165-65 280-45 397-130s178-149 290-168c89-15 164-12 246 10" fill="none" stroke="#776c5c" strokeWidth="2" strokeDasharray="7 7" opacity="0.8" />
      <circle cx={CITY_CENTER.x} cy={CITY_CENTER.y} r="302" fill="#c1a977" opacity="0.13" stroke="#756b59" strokeWidth="3" />
      <circle cx={CITY_CENTER.x} cy={CITY_CENTER.y} r="252" fill="#cbb489" opacity="0.25" stroke="#756b59" strokeWidth="2.2" strokeDasharray="9 8" />
      <circle cx={CITY_CENTER.x} cy={CITY_CENTER.y} r="158" fill="#d8c59d" opacity="0.62" stroke="#756b59" strokeWidth="2" />
      <g fill="none" stroke="#a47b5d" strokeWidth="13" opacity="0.48" strokeLinecap="round">
        <path d="M600 165V635" />
        <path d="M382 400H818" />
        <path d="M450 240 750 560" />
        <path d="M750 240 450 560" />
      </g>
      <g fill="#d0bd91" stroke="#8a745d" strokeWidth="1" opacity="0.9">
        {blocks.map((block, index) => (
          <g key={`city-block-${index}`} transform={`rotate(${block.rotation} ${block.x + block.width / 2} ${block.y + block.height / 2})`}>
            <rect x={block.x} y={block.y} width={block.width} height={block.height} rx="2" />
            <path d={`M${block.x + 3} ${block.y + block.height * 0.62}h${Math.max(4, block.width - 6)}`} stroke="#9b755a" strokeWidth="1" opacity="0.76" />
            {index % 3 === 0 && <path d={`M${block.x + block.width * 0.24} ${block.y - 3}l${block.width * 0.24} -4 ${block.width * 0.24} 4Z`} fill="#b8795b" stroke="#805e4e" strokeWidth="0.7" />}
          </g>
        ))}
      </g>
      <g fill="none" stroke="#8b6a53" strokeWidth="3" opacity="0.78">
        <circle cx={CITY_CENTER.x} cy={CITY_CENTER.y} r="305" />
        <path d="M600 94v35M600 671v35M294 400h34M868 400h38" />
      </g>
      <g fill="#855f4e" opacity="0.85">
        <path d="M600 88l-9 13h18Z" />
        <path d="M600 712l-9-13h18Z" />
        <path d="M276 400l13-9v18Z" />
        <path d="M924 400l-13-9v18Z" />
      </g>
      <g fill="#e5d6ad" stroke="#6c6758" strokeWidth="1.4">
        {buildings.map((building) => (
          <g key={building.id}>
            <rect x={building.x} y={building.y} width={building.width} height={building.height} rx="3" />
            <path d={`M${building.x} ${building.y + 7}h${building.width}`} stroke="#a27c5e" />
            <text x={building.x + 6} y={building.y + building.height / 2 + 4} fontFamily="ui-sans-serif" fontSize="9" fill="#50483e" stroke="none">{building.name}</text>
          </g>
        ))}
      </g>
      <g transform={`translate(${CITY_CENTER.x} ${CITY_CENTER.y})`}>
        <path d="M-44 20 0-55 44 20Z" fill="#5f6e69" stroke="#4e5e5a" strokeWidth="2" />
        <path d="M-24 13 0-36 24 13Z" fill="url(#mountain-snow)" opacity="0.85" />
        <rect x="-30" y="20" width="60" height="24" fill="#8f694e" stroke="#594d42" strokeWidth="2" />
        <path d="M-22 20v-18h12v18M10 20v-24h12v24" fill="none" stroke="#dcc39d" strokeWidth="3" />
      </g>
      <text x="104" y="104" fill={labelFill} fontFamily="Georgia, serif" fontSize="28">{cityName}</text>
      <text x="104" y="130" fill={labelFill} fontFamily="ui-sans-serif" fontSize="11" letterSpacing="1.5" opacity="0.7">LOCAL MAP / EDITABLE OBJECTS</text>
      <text x="904" y="716" fill={labelFill} fontFamily="Georgia, serif" fontSize="18" opacity="0.75">{cityName} city plan</text>
    </g>
  );
}

interface MiniMapProps {
  world: WorldData;
  selectedId: string;
}

function MiniMap({ world, selectedId }: MiniMapProps) {
  const selected = world.settlements.find((settlement) => settlement.id === selectedId);
  return (
    <div className="minimap">
      <div className="minimap-heading"><span>MINIMAP</span><Icon name="more" size={15} /></div>
      <svg viewBox="0 0 240 140" aria-label="Minimap">
        <rect width="240" height="140" fill="#76929e" />
        <path d="M22 47c20-28 43-34 68-25 24 9 38-15 61-8 28 9 32 37 56 35 23-1 29 23 19 46-9 22-36 14-50 30-17 18-33-10-60 2-28 13-38-11-58-9-24 2-46-35-36-71Z" fill="#c7b98d" />
        <path d="M126 12c-8 28-14 40-30 56-10 10-15 25-15 52" fill="none" stroke="#4e7e98" strokeWidth="2" opacity="0.7" />
        {world.forests.map((forest) => <polygon key={forest.id} points={forest.points.map((point) => `${point.x / 5},${point.y / 5.7}`).join(" ")} fill="#5b7659" opacity="0.24" />)}
        {world.settlements.map((settlement) => <circle key={settlement.id} cx={settlement.x / 5} cy={settlement.y / 5.7} r={settlement.id === selectedId ? 3.2 : 2} fill={settlement.id === selectedId ? "#e0a16c" : "#594f43"} />)}
        {selected && <rect x={selected.x / 5 - 8} y={selected.y / 5.7 - 7} width="16" height="14" fill="none" stroke="#e0a16c" strokeWidth="1" opacity="0.8" />}
      </svg>
    </div>
  );
}
