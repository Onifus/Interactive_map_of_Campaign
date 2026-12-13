import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import type { Building, MapStyle, MapLevel, Mode, Point, Route, Settlement, ToolId, WorldData } from "../types";
import { renderAtlasTerrain } from "../map-engine/atlasRenderer";
import { hashSeed, seededRandom } from "../map-engine/prng";
import { WORLD_HEIGHT, WORLD_WIDTH } from "../map-engine/worldGenerator";
import { Icon } from "./Icon";

interface MapCanvasProps {
  world: WorldData;
  level: MapLevel;
  selectedId: string;
  tool: ToolId;
  styleMode: MapStyle;
  mode: Mode;
  onSelectSettlement: (settlement: Settlement) => void;
  onSelectBuilding: (building: Building) => void;
  onOpenLocation: (settlement: Settlement) => void;
  onMapAction: (point: Point) => void;
  onZoomChange: (zoom: number) => void;
}

interface Viewport {
  x: number;
  y: number;
  scale: number;
}

interface SettlementBlock {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  roof: string;
}

interface SettlementPlan {
  boundary: Point[];
  primaryRoads: Point[][];
  secondaryRoads: Point[][];
  blocks: SettlementBlock[];
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function pointsToPath(points: Point[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

function smoothPath(points: Point[]): string {
  if (points.length < 2) return "";
  if (points.length === 2) return `M${points[0].x} ${points[0].y}L${points[1].x} ${points[1].y}`;
  let path = `M${points[0].x} ${points[0].y}`;
  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    const midpoint = { x: (current.x + next.x) / 2, y: (current.y + next.y) / 2 };
    path += `Q${current.x} ${current.y} ${midpoint.x} ${midpoint.y}`;
  }
  const penultimate = points[points.length - 2];
  const last = points[points.length - 1];
  return path + `Q${penultimate.x} ${penultimate.y} ${last.x} ${last.y}`;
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

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function isVisible(point: Point, viewport: Viewport, padding: number): boolean {
  const left = -viewport.x / viewport.scale - padding;
  const top = -viewport.y / viewport.scale - padding;
  const right = (WORLD_WIDTH - viewport.x) / viewport.scale + padding;
  const bottom = (WORLD_HEIGHT - viewport.y) / viewport.scale + padding;
  return point.x >= left && point.x <= right && point.y >= top && point.y <= bottom;
}

function makeSettlementPlan(settlement: Settlement, seed: number, routes: Route[]): SettlementPlan {
  const random = seededRandom(hashSeed(`${seed}:${settlement.id}:settlement-plan`));
  const radius = settlement.kind === "capital" ? 98 : settlement.kind === "city" ? 78 : settlement.kind === "fortress" ? 60 : 46;
  const boundary: Point[] = [];
  for (let index = 0; index < 18; index += 1) {
    const angle = (Math.PI * 2 * index) / 18;
    const wobble = 0.86 + random() * 0.28;
    boundary.push({ x: settlement.x + Math.cos(angle) * radius * wobble, y: settlement.y + Math.sin(angle) * radius * 0.72 * wobble });
  }

  const primaryRoads: Point[][] = [];
  const roadCount = settlement.kind === "village" ? 3 : 5;
  for (let index = 0; index < roadCount; index += 1) {
    const angle = (Math.PI * 2 * index) / roadCount + random() * 0.18;
    const length = radius * (1.18 + random() * 0.3);
    const bend = (random() - 0.5) * radius * 0.45;
    const normal = { x: -Math.sin(angle), y: Math.cos(angle) };
    primaryRoads.push([
      { x: settlement.x - Math.cos(angle) * length, y: settlement.y - Math.sin(angle) * length },
      { x: settlement.x + normal.x * bend, y: settlement.y + normal.y * bend },
      { x: settlement.x + Math.cos(angle) * length, y: settlement.y + Math.sin(angle) * length },
    ]);
  }

  const secondaryRoads: Point[][] = [];
  for (let index = -2; index <= 2; index += 1) {
    const offset = index * radius * 0.19;
    secondaryRoads.push([
      { x: settlement.x - radius * 0.82, y: settlement.y + offset },
      { x: settlement.x - radius * 0.24, y: settlement.y + offset * 0.78 },
      { x: settlement.x + radius * 0.8, y: settlement.y + offset * 0.58 },
    ]);
  }

  const closestRoutePoint = routes
    .filter((route) => route.kind !== "river")
    .flatMap((route) => route.points)
    .sort((a, b) => distance(a, settlement) - distance(b, settlement))[0];
  if (closestRoutePoint && distance(closestRoutePoint, settlement) < 280) {
    primaryRoads.push([
      closestRoutePoint,
      { x: (closestRoutePoint.x + settlement.x) / 2 + (random() - 0.5) * 28, y: (closestRoutePoint.y + settlement.y) / 2 + (random() - 0.5) * 28 },
      { x: settlement.x, y: settlement.y },
    ]);
  }

  const blocks: SettlementBlock[] = [];
  const rows = settlement.kind === "capital" ? 8 : settlement.kind === "city" ? 7 : settlement.kind === "fortress" ? 5 : 4;
  const columns = settlement.kind === "capital" ? 10 : settlement.kind === "city" ? 8 : settlement.kind === "fortress" ? 6 : 5;
  const stepX = radius * 1.58 / columns;
  const stepY = radius * 1.18 / rows;
  for (let row = -rows; row <= rows && blocks.length < rows * columns * 2; row += 1) {
    for (let column = -columns; column <= columns && blocks.length < rows * columns * 2; column += 1) {
      const x = settlement.x + column * stepX + (random() - 0.5) * 6;
      const y = settlement.y + row * stepY + (random() - 0.5) * 5;
      if (!pointInPolygon({ x, y }, boundary) || Math.abs(column) < 1 && Math.abs(row) < 1) continue;
      const width = Math.max(8, stepX * (0.54 + random() * 0.22));
      const height = Math.max(5, stepY * (0.48 + random() * 0.2));
      blocks.push({ x: x - width / 2, y: y - height / 2, width, height, rotation: -7 + random() * 14, roof: ["#a96f55", "#b67d5e", "#98684f", "#c08c64"][Math.floor(random() * 4)] });
    }
  }
  return { boundary, primaryRoads, secondaryRoads, blocks };
}

function levelCopy(level: MapLevel): string {
  return level === "region" ? "World map / region focus" : "World map";
}

export function MapCanvas({ world, level, selectedId, tool, styleMode, mode, onSelectSettlement, onSelectBuilding, onOpenLocation, onMapAction, onZoomChange }: MapCanvasProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const zoomLabelRef = useRef<HTMLSpanElement>(null);
  const panRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const viewportRef = useRef<Viewport>({ x: 0, y: 0, scale: 1 });
  const wheelFrameRef = useRef<number | null>(null);
  const wheelCommitRef = useRef<number | null>(null);
  const wheelIntentRef = useRef({ clientX: 0, clientY: 0, deltaY: 0 });
  const [viewport, setViewport] = useState<Viewport>({ x: 0, y: 0, scale: 1 });
  const isParchment = styleMode === "parchment";

  const writeCameraTransform = (next: Viewport): void => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!cameraRef.current || !bounds) return;
    const nextX = (next.x / WORLD_WIDTH) * bounds.width;
    const nextY = (next.y / WORLD_HEIGHT) * bounds.height;
    cameraRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) scale(${next.scale})`;
    if (zoomLabelRef.current) zoomLabelRef.current.textContent = `${Math.round(next.scale * 100)}%`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const draw = (): void => renderAtlasTerrain({ canvas, world, styleMode, detailScale: viewportRef.current.scale });
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [world, styleMode, viewport.scale]);

  useEffect(() => () => {
    if (wheelFrameRef.current !== null) cancelAnimationFrame(wheelFrameRef.current);
    if (wheelCommitRef.current !== null) window.clearTimeout(wheelCommitRef.current);
  }, []);

  useLayoutEffect(() => {
    writeCameraTransform(viewportRef.current);
  }, [viewport]);

  const screenToMap = (clientX: number, clientY: number): Point => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return { x: 600, y: 400 };
    const currentViewport = viewportRef.current;
    const screenX = ((clientX - bounds.left) / bounds.width) * WORLD_WIDTH;
    const screenY = ((clientY - bounds.top) / bounds.height) * WORLD_HEIGHT;
    return { x: (screenX - currentViewport.x) / currentViewport.scale, y: (screenY - currentViewport.y) / currentViewport.scale };
  };

  const updateViewport = (next: Viewport): void => {
    const clamped = { ...next, scale: clamp(next.scale, 0.55, 6.4) };
    viewportRef.current = clamped;
    writeCameraTransform(clamped);
    setViewport(clamped);
    onZoomChange(clamped.scale);
  };

  const updateViewportFromWheel = (next: Viewport): void => {
    const clamped = { ...next, scale: clamp(next.scale, 0.55, 6.4) };
    viewportRef.current = clamped;
    writeCameraTransform(clamped);
    if (wheelCommitRef.current !== null) window.clearTimeout(wheelCommitRef.current);
    wheelCommitRef.current = window.setTimeout(() => {
      const finalViewport = viewportRef.current;
      setViewport(finalViewport);
      onZoomChange(finalViewport.scale);
      wheelCommitRef.current = null;
    }, 75);
  };

  const zoomAround = (clientX: number, clientY: number, direction: number, fromWheel = false): void => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const mapPoint = screenToMap(clientX, clientY);
    const screenX = ((clientX - bounds.left) / bounds.width) * WORLD_WIDTH;
    const screenY = ((clientY - bounds.top) / bounds.height) * WORLD_HEIGHT;
    const currentViewport = viewportRef.current;
    const nextScale = clamp(currentViewport.scale * direction, 0.55, 6.4);
    const nextViewport = { scale: nextScale, x: screenX - mapPoint.x * nextScale, y: screenY - mapPoint.y * nextScale };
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
      zoomAround(intent.clientX, intent.clientY, clamp(Math.pow(1.0018, -deltaY), 0.84, 1.2), true);
    });
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>): void => {
    if (event.button !== 0 || tool !== "select") return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest("button, input, textarea, .minimap, .map-stage-header, .building-object")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>): void => {
    if (!panRef.current || panRef.current.pointerId !== event.pointerId) return;
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const dx = ((event.clientX - panRef.current.x) / bounds.width) * WORLD_WIDTH;
    const dy = ((event.clientY - panRef.current.y) / bounds.height) * WORLD_HEIGHT;
    panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    const next = { ...viewportRef.current, x: viewportRef.current.x + dx, y: viewportRef.current.y + dy };
    viewportRef.current = next;
    setViewport(next);
  };

  const handlePointerUp = (): void => { panRef.current = null; };
  const handleMapClick = (event: MouseEvent<SVGSVGElement>): void => { if (tool !== "select") onMapAction(screenToMap(event.clientX, event.clientY)); };
  const handleZoomButton = (direction: number): void => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    zoomAround(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, direction);
  };

  return <div className={`map-stage ${tool === "select" ? "is-selecting" : "is-drawing"}`} ref={stageRef} onWheel={handleWheel} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}>
    <div className="map-stage-header"><div><span className="map-stage-kicker">Atlas / {mode === "GM" ? "Game Master view" : "Player view"}</span><strong>{levelCopy(level)}</strong></div><div className="map-stage-meta"><span className="live-dot" /> {world.name}</div></div>
    <div className="map-camera" ref={cameraRef}>
      <canvas ref={canvasRef} className="map-raster-canvas" aria-hidden="true" />
      <svg className="map-svg" viewBox="0 0 1200 800" preserveAspectRatio="none" role="application" aria-label="Interactive fantasy world atlas" onClick={handleMapClick}>
        <rect width={WORLD_WIDTH} height={WORLD_HEIGHT} fill="transparent" />
        <WorldVectorOverlay world={world} selectedId={selectedId} mode={mode} zoom={viewport.scale} viewport={viewport} labelFill={isParchment ? "#4c4539" : "#514c3f"} onSelectSettlement={onSelectSettlement} onSelectBuilding={onSelectBuilding} onOpenLocation={onOpenLocation} />
      </svg>
    </div>
    <div className="map-controls"><button className="map-control-button" onClick={() => handleZoomButton(1.15)} title="Přiblížit"><Icon name="plus" size={16} /></button><span className="map-zoom-label" ref={zoomLabelRef}>{Math.round(viewport.scale * 100)}%</span><button className="map-control-button" onClick={() => handleZoomButton(0.87)} title="Oddálit"><Icon name="minus" size={16} /></button><button className="map-control-button" onClick={() => updateViewport({ x: 0, y: 0, scale: 1 })} title="Vycentrovat"><Icon name="crosshair" size={16} /></button></div>
    <div className="map-compass" aria-label="Compass"><Icon name="compass" size={25} /><span>N</span></div>
    <MiniMap world={world} selectedId={selectedId} />
  </div>;
}

function WorldVectorOverlay({ world, selectedId, mode, zoom, viewport, labelFill, onSelectSettlement, onSelectBuilding, onOpenLocation }: { world: WorldData; selectedId: string; mode: Mode; zoom: number; viewport: Viewport; labelFill: string; onSelectSettlement: (settlement: Settlement) => void; onSelectBuilding: (building: Building) => void; onOpenLocation: (settlement: Settlement) => void }) {
  const visibleSettlements = world.settlements.filter((settlement) => isVisible(settlement, viewport, 180));
  return <>
    {world.layers.states && <g fill="none" stroke="#9c664d" strokeWidth="1.3" strokeDasharray="7 8" opacity="0.58"><path d="M370 108c12 75 4 131 42 204 29 57 29 123 12 203" /><path d="M635 91c-18 83-42 149-35 235 5 62 45 102 81 153" /><path d="M840 142c-65 74-100 128-99 223 1 77 33 129 65 197" /></g>}
    {world.layers.labels && <g fill={labelFill} fontFamily="Georgia, serif" opacity={0.78}><text x="184" y="132" fontSize="19" letterSpacing="3">NORTHREACH</text><text x="548" y="170" fontSize="19" letterSpacing="3">THE CROWNLANDS</text><text x="752" y="620" fontSize="19" letterSpacing="3">ASHEN VALE</text><text x="960" y="92" fontSize="13" letterSpacing="2">THE EASTERN SEA</text></g>}
    {world.layers.routes && world.routes.map((route) => <RouteLayer key={route.id} route={route} zoom={zoom} />)}
    {world.layers.places && visibleSettlements.map((settlement) => <SettlementDetailLayer key={`detail-${settlement.id}`} settlement={settlement} routes={world.routes} seed={world.seed} zoom={zoom} selected={selectedId === settlement.id} labelFill={labelFill} hidden={mode === "Player" && settlement.id === "blackglass"} onSelectBuilding={onSelectBuilding} />)}
    {world.layers.places && world.markers.map((marker) => <g key={marker.id} transform={`translate(${marker.x} ${marker.y})`} className="map-marker"><circle r="7" fill="#273c45" stroke="#e6d9bb" strokeWidth="1.4" /><path d={marker.kind === "cave" ? "M-4 3 0-5 5 3" : marker.kind === "ruin" ? "M-5 4V-3h3v3h4v-3h3v7Z" : "M0-6 2 0 7 2 2 4 0 9-2 4-7 2-2 0Z"} fill="#d8c49b" />{world.layers.labels && <text x="12" y="4" fill={labelFill} fontSize="11" fontFamily="ui-sans-serif">{marker.label}</text>}</g>)}
    {world.layers.places && visibleSettlements.map((settlement) => <SettlementGlyph key={settlement.id} settlement={settlement} selected={selectedId === settlement.id} zoom={zoom} labelFill={labelFill} disabled={mode === "Player" && settlement.id === "blackglass"} onSelect={onSelectSettlement} onOpen={onOpenLocation} />)}
    <MapCartouche worldName={world.name} />
  </>;
}

function RouteLayer({ route, zoom }: { route: Route; zoom: number }) {
  const isRiver = route.kind === "river";
  const width = isRiver ? 3.2 : route.kind === "trade" ? 3 : zoom > 1.35 ? 2.2 : 1.7;
  return <g className={`route-layer route-${route.kind}`}><path d={smoothPath(route.points)} fill="none" stroke={isRiver ? "#2c657b" : "#765744"} strokeWidth={width + (isRiver ? 3 : 2)} opacity={isRiver ? 0.18 : 0.18} strokeLinecap="round" strokeLinejoin="round" /><path d={smoothPath(route.points)} fill="none" stroke={isRiver ? "#4c91a5" : route.kind === "trade" ? "#9b684e" : "#a27a5b"} strokeWidth={width} strokeDasharray={route.kind === "road" && zoom < 1.2 ? "8 6" : undefined} opacity={isRiver ? 0.84 : 0.88} strokeLinecap="round" strokeLinejoin="round" /></g>;
}

function SettlementDetailLayer({ settlement, routes, seed, zoom, selected, labelFill, hidden, onSelectBuilding }: { settlement: Settlement; routes: Route[]; seed: number; zoom: number; selected: boolean; labelFill: string; hidden: boolean; onSelectBuilding: (building: Building) => void }) {
  const plan = useMemo(() => makeSettlementPlan(settlement, seed, routes), [routes, seed, settlement]);
  const detailOpacity = clamp((zoom - 1.02) / 0.34, 0, 1);
  const buildingOpacity = clamp((zoom - 1.32) / 0.38, 0, 1);
  if (hidden) return null;
  return <g className="settlement-detail" opacity={detailOpacity} pointerEvents={detailOpacity > 0.02 ? "auto" : "none"}>
    <polygon points={pointsToPath(plan.boundary)} fill={settlement.kind === "fortress" ? "#9d9a83" : "#c6ad7c"} opacity="0.5" stroke="#705a47" strokeWidth="1.5" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">{plan.primaryRoads.map((road, index) => <g key={`primary-${index}`}><path d={smoothPath(road)} stroke="#664f43" strokeWidth="7" opacity="0.32" /><path d={smoothPath(road)} stroke="#d7b984" strokeWidth="2.7" opacity="0.9" /></g>)}{plan.secondaryRoads.map((road, index) => <path key={`secondary-${index}`} d={smoothPath(road)} stroke="#987457" strokeWidth="1.6" opacity="0.65" />)}</g>
    <g opacity={buildingOpacity}>{plan.blocks.map((block, index) => <g key={`${settlement.id}-block-${index}`} transform={`rotate(${block.rotation} ${block.x + block.width / 2} ${block.y + block.height / 2})`}><rect x={block.x} y={block.y} width={block.width} height={block.height} rx="1.5" fill="#d6bd8b" stroke="#765c4b" strokeWidth="0.9" /><path d={`M${block.x + block.width * 0.18} ${block.y}l${block.width * 0.32} -${block.height * 0.5} ${block.width * 0.32} ${block.height * 0.5}Z`} fill={block.roof} stroke="#704f42" strokeWidth="0.7" /></g>)}{settlement.buildings.map((building) => <g key={building.id} className="building-object" role="button" tabIndex={0} onClick={(event) => { event.stopPropagation(); onSelectBuilding(building); }} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelectBuilding(building); } }}><rect x={building.x} y={building.y} width={building.width} height={building.height} rx="2" fill="#e6d4a9" stroke="#59473e" strokeWidth="1.5" /><path d={`M${building.x} ${building.y + 3}l${building.width / 2} -${Math.max(3, building.height * 0.42)} ${building.width} ${Math.max(3, building.height * 0.18)}v${building.height - 3}h-${building.width}Z`} fill="#b07156" opacity="0.88" /><title>{building.name}</title></g>)}</g>
    {selected && zoom > 1.58 && <text x={settlement.x + 14} y={settlement.y - 20} fill={labelFill} fontSize="12" fontFamily="Georgia, serif">{settlement.name}</text>}
  </g>;
}

function SettlementGlyph({ settlement, selected, zoom, labelFill, disabled, onSelect, onOpen }: { settlement: Settlement; selected: boolean; zoom: number; labelFill: string; disabled: boolean; onSelect: (settlement: Settlement) => void; onOpen: (settlement: Settlement) => void }) {
  const glyphOpacity = clamp(1 - (zoom - 1.44) / 0.3, 0, 1);
  const color = settlement.kind === "capital" ? "#b86d4a" : settlement.kind === "fortress" ? "#536b75" : "#8a6c58";
  const size = settlement.kind === "capital" ? 11 : settlement.kind === "city" ? 8 : 6;
  return <g transform={`translate(${settlement.x} ${settlement.y})`} className={`settlement-glyph ${selected ? "is-selected" : ""}${disabled ? " is-hidden-player" : ""}`} style={{ opacity: glyphOpacity, pointerEvents: glyphOpacity < 0.05 || disabled ? "none" : "auto" }} onClick={(event) => { event.stopPropagation(); if (!disabled) onSelect(settlement); }} onDoubleClick={(event) => { event.stopPropagation(); if (!disabled) onOpen(settlement); }}>
    {selected && <circle r={size + 8} fill="none" stroke="#e0a16c" strokeWidth="1.3" strokeDasharray="4 4" />}
    <path d={`M0 -${size + 5}L${size + 5} 0L0 ${size + 5}L-${size + 5} 0Z`} fill="#eadbb8" opacity="0.9" />
    <circle r={size} fill={color} stroke="#3b4141" strokeWidth="1.5" />
    <path d={settlement.kind === "capital" ? "M-5 2h10M-3-3h6M-2-7h4v4h-4Z" : settlement.kind === "fortress" ? "M-5 4V-4h10v8M-2-4v-5h4v5" : "M-4 3v-6h8v6M-5 3h10"} fill="none" stroke="#f6e8c7" strokeWidth="1.1" />
    <text x="15" y="4" fill={labelFill} fontSize={settlement.kind === "capital" ? "16" : "13"} fontFamily="Georgia, serif">{settlement.name}</text>
    {settlement.kind === "capital" && <text x="15" y="18" fill={labelFill} opacity="0.68" fontSize="8" fontFamily="ui-sans-serif" letterSpacing="1.2">CAPITAL</text>}
  </g>;
}

function MapCartouche({ worldName }: { worldName: string }) {
  return <g className="map-cartouche" transform="translate(88 72)"><path d="M0 10 18 2h214l18 8-8 17 8 17-18 8H18L0 44l8-17Z" fill="#e3cea0" opacity="0.9" stroke="#6e553c" strokeWidth="1.7" /><path d="M22 10h202M22 44h202" stroke="#9b704d" strokeWidth="1" opacity="0.6" /><text x="30" y="34" fill="#4b4033" fontFamily="Georgia, serif" fontSize="25" letterSpacing="2.4">{worldName.toUpperCase()}</text></g>;
}

function MiniMap({ world, selectedId }: { world: WorldData; selectedId: string }) {
  const selected = world.settlements.find((settlement) => settlement.id === selectedId);
  return <div className="minimap"><div className="minimap-heading"><span>MINIMAP / WORLD</span><Icon name="more" size={15} /></div><svg viewBox="0 0 240 140" aria-label="Minimap"><rect width="240" height="140" fill="#385f6a" /><polygon points={world.terrain.coastline.map((point) => `${point.x / 5},${point.y / 5.72}`).join(" ")} fill="#c7b98d" />{world.terrain.islands.map((island, index) => <polygon key={`island-${index}`} points={island.map((point) => `${point.x / 5},${point.y / 5.72}`).join(" ")} fill="#bda979" />)}{world.routes.map((route) => <polyline key={route.id} points={route.points.map((point) => `${point.x / 5},${point.y / 5.72}`).join(" ")} fill="none" stroke={route.kind === "river" ? "#5c91a3" : "#8c684e"} strokeWidth={route.kind === "river" ? 1.5 : 0.9} opacity="0.72" />)}{world.settlements.map((settlement) => <circle key={settlement.id} cx={settlement.x / 5} cy={settlement.y / 5.72} r={settlement.id === selectedId ? 3.2 : 2} fill={settlement.id === selectedId ? "#e0a16c" : "#594f43"} />)}{selected && <rect x={selected.x / 5 - 8} y={selected.y / 5.72 - 7} width="16" height="14" fill="none" stroke="#e0a16c" strokeWidth="1" opacity="0.8" />}</svg></div>;
}
