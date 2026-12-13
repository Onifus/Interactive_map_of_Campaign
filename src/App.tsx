import { useCallback, useEffect, useMemo, useState } from "react";
import { createNewWorld, initialWorld } from "./data";
import { Inspector } from "./components/Inspector";
import { AzgaarAtlasEngine } from "./components/AzgaarAtlasEngine";
import { Icon } from "./components/Icon";
import { LeftRail } from "./components/LeftRail";
import { MapCanvas } from "./components/MapCanvas";
import { StatusBar } from "./components/StatusBar";
import { TopBar } from "./components/TopBar";
import { downloadWorld, loadWorld, normalizeWorld, saveWorld } from "./storage";
import type { Building, CustomBuilding, LayerId, MapEngine, MapLevel, MapStyle, Mode, Point, Settlement, ToolId, WorldData } from "./types";
import "./styles.css";

type SidebarPanel = "inspector" | "layers";

function nextId(prefix: string): string {
  return prefix + "-" + Math.random().toString(36).slice(2, 8);
}

function makeForestPoints(center: Point, seed: number, index: number): Point[] {
  let state = (seed + index * 2654435761) >>> 0;
  const random = (): number => {
    state = Math.imul(state + 0x6d2b79f5, 1) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
  const points: Point[] = [];
  const radiusX = 44 + random() * 35;
  const radiusY = 32 + random() * 28;
  const pointCount = 7;
  for (let pointIndex = 0; pointIndex < pointCount; pointIndex += 1) {
    const angle = (Math.PI * 2 * pointIndex) / pointCount;
    const radius = 0.78 + random() * 0.34;
    points.push({
      x: center.x + Math.cos(angle) * radiusX * radius,
      y: center.y + Math.sin(angle) * radiusY * radius,
    });
  }
  return points;
}

export default function App() {
  const [world, setWorld] = useState<WorldData>(() => loadWorld(initialWorld));
  const [selectedId, setSelectedId] = useState<string>("aurelia");
  const [level, setLevel] = useState<MapLevel>("world");
  const [tool, setTool] = useState<ToolId>("select");
  const [mode, setMode] = useState<Mode>("GM");
  const [mapStyle, setMapStyle] = useState<MapStyle>("ink");
  const [mapEngine, setMapEngine] = useState<MapEngine>("azgaar");
  const [activePanel, setActivePanel] = useState<SidebarPanel>("inspector");
  const [query, setQuery] = useState("");
  const [zoom, setZoom] = useState(1);
  const [undoStack, setUndoStack] = useState<WorldData[]>([]);
  const [redoStack, setRedoStack] = useState<WorldData[]>([]);
  const [savedLabel, setSavedLabel] = useState("Saved just now");
  const [toast, setToast] = useState("");

  const handleZoomChange = useCallback((nextZoom: number): void => {
    setZoom(nextZoom);
  }, []);

  const selectedSettlement = world.settlements.find((settlement) => settlement.id === selectedId);
  const searchResults = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return world.settlements.filter((settlement) => [settlement.name, settlement.region, settlement.description].join(" ").toLowerCase().includes(normalized)).slice(0, 5);
  }, [query, world.settlements]);

  useEffect(() => {
    saveWorld(world);
    setSavedLabel("Saved just now");
  }, [world]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        if (event.shiftKey) redo();
        else undo();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        saveWorld(world);
        setToast("World saved locally");
      }
      if (!event.metaKey && !event.ctrlKey && event.target instanceof HTMLInputElement === false && event.target instanceof HTMLTextAreaElement === false) {
        const shortcuts: Record<string, ToolId> = { v: "select", b: "forest", r: "road", m: "marker", t: "label" };
        const nextTool = shortcuts[event.key.toLowerCase()];
        if (nextTool) setTool(nextTool);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const commit = (updater: (current: WorldData) => WorldData): void => {
    setWorld((current) => {
      const next = updater(current);
      setUndoStack((history) => [...history.slice(-24), current]);
      setRedoStack([]);
      return { ...next, updatedAt: Date.now() };
    });
  };

  function undo(): void {
    const previous = undoStack[undoStack.length - 1];
    if (!previous) return;
    setUndoStack((history) => history.slice(0, -1));
    setRedoStack((history) => [...history, world]);
    setWorld(previous);
    setToast("Undid last change");
  }

  function redo(): void {
    const next = redoStack[redoStack.length - 1];
    if (!next) return;
    setRedoStack((history) => history.slice(0, -1));
    setUndoStack((history) => [...history, world]);
    setWorld(next);
    setToast("Redid change");
  }

  const handleUpdateSettlement = (id: string, patch: Partial<Settlement>): void => {
    commit((current) => ({
      ...current,
      settlements: current.settlements.map((settlement) => settlement.id === id ? { ...settlement, ...patch } : settlement),
    }));
  };

  const handleAddBuilding = (id: string): void => {
    commit((current) => ({
      ...current,
      settlements: current.settlements.map((settlement) => {
        if (settlement.id !== id) return settlement;
        const count = settlement.buildings.length;
        const building: Building = {
          id: nextId("building"),
          name: count === 0 ? "New house" : "New building " + (count + 1),
          x: settlement.x + ((count % 4) - 1.5) * 20,
          y: settlement.y + (Math.floor(count / 4) - 0.5) * 18,
          width: 16,
          height: 11,
          kind: count % 2 === 0 ? "house" : "temple",
        };
        return { ...settlement, buildings: [...settlement.buildings, building] };
      }),
    }));
    setToast("Editable building added");
  };

  const handleRenameCustomBuilding = (settlementId: string, building: Building): void => {
    commit((current) => ({
      ...current,
      customBuildings: [
        ...current.customBuildings.filter((candidate) => candidate.id !== building.id),
        { ...building, settlementId } satisfies CustomBuilding,
      ],
    }));
    setToast("Building name saved");
  };

  const handleAddCustomBuilding = (settlementId: string, building: Building): void => {
    commit((current) => ({ ...current, customBuildings: [...current.customBuildings, { ...building, settlementId }] }));
    setToast("Building added to the atlas");
  };

  const handleMapAction = (point: Point): void => {
    if (tool === "forest") {
      commit((current) => ({
        ...current,
        forests: [...current.forests, {
          id: nextId("forest"),
          name: "New forest",
          points: makeForestPoints(point, current.seed, current.forests.length),
        }],
      }));
      setToast("Forest patch added");
    } else if (tool === "road") {
      const route = {
        id: nextId("route"),
        name: "New route",
        kind: "custom" as const,
        points: [{ x: point.x - 95, y: point.y + 42 }, point, { x: point.x + 110, y: point.y - 28 }],
      };
      commit((current) => ({ ...current, routes: [...current.routes, route] }));
      setToast("Editable route added");
    } else if (tool === "marker" || tool === "label") {
      const marker = {
        id: nextId("marker"),
        label: tool === "marker" ? "New point of interest" : "New label",
        kind: tool === "marker" ? "landmark" as const : "label" as const,
        x: point.x,
        y: point.y,
      };
      commit((current) => ({ ...current, markers: [...current.markers, marker] }));
      setToast(tool === "marker" ? "Marker added" : "Label added");
    }
  };

  const handleNewWorld = (): void => {
    commit(() => createNewWorld());
    setSelectedId("aurelia");
    setLevel("world");
    setActivePanel("inspector");
    setToast("New atlas created");
  };

  const handleOpenLocation = (settlement: Settlement): void => {
    setSelectedId(settlement.id);
    setLevel("world");
    setActivePanel("inspector");
    setTool("select");
    setToast("Focused " + settlement.name + " in the continuous atlas");
  };

  const handleSearchResult = (settlement: Settlement): void => {
    setSelectedId(settlement.id);
    setLevel("region");
    setQuery("");
    setActivePanel("inspector");
    setToast("Focused on " + settlement.name);
  };

  const handleImport = async (file: File): Promise<void> => {
    try {
      const content = await file.text();
      const parsed = JSON.parse(content) as Partial<WorldData>;
      const schemaVersion = (parsed as { schemaVersion?: number } | null)?.schemaVersion;
      if (!parsed || (schemaVersion !== 1 && schemaVersion !== 2) || !Array.isArray(parsed.settlements)) throw new Error("Invalid world");
      commit(() => normalizeWorld(parsed, initialWorld));
      setSelectedId(parsed.settlements[0]?.id ?? "");
      setToast("World imported");
    } catch {
      setToast("Import failed — invalid world file");
    }
  };

  const handleToggleLayer = (layer: LayerId): void => {
    commit((current) => ({ ...current, layers: { ...current.layers, [layer]: !current.layers[layer] } }));
  };

  return (
    <div className={"app-shell " + (mapStyle === "parchment" ? "is-parchment" : "")}>
      <TopBar
        worldName={world.name}
        mode={mode}
        mapStyle={mapStyle}
        level={level}
        query={query}
        searchResults={searchResults}
        savedLabel={savedLabel}
        engine={mapEngine}
        onModeChange={setMode}
        onEngineChange={setMapEngine}
        onStyleChange={setMapStyle}
          onLevelChange={(nextLevel) => {
          setLevel(nextLevel === "location" ? "world" : nextLevel);
          setTool("select");
        }}
        onQueryChange={setQuery}
        onSearchResult={handleSearchResult}
        onExport={() => {
          downloadWorld(world);
          setToast("World exported");
        }}
        onImport={handleImport}
      />
      <div className={`workspace ${mapEngine === "azgaar" ? "is-engine-workspace" : ""}`}>
        {mapEngine === "studio" && <LeftRail
          tool={tool}
          activePanel={activePanel}
          onToolChange={(nextTool) => {
            setTool(nextTool);
            setActivePanel("inspector");
          }}
          onPanelChange={setActivePanel}
          onNewWorld={handleNewWorld}
          onUndo={undo}
          onRedo={redo}
          canUndo={undoStack.length > 0}
          canRedo={redoStack.length > 0}
        />}
        {mapEngine === "azgaar" ? <main className="engine-column"><AzgaarAtlasEngine
          world={world}
          selectedId={selectedId}
          mode={mode}
          styleMode={mapStyle}
          tool={tool}
          onToolChange={setTool}
          onSelectSettlement={(settlement) => {
            setSelectedId(settlement.id);
            setActivePanel("inspector");
          }}
          onSelectBuilding={(building) => setToast("Selected building: " + building.name)}
          onOpenLocation={handleOpenLocation}
          onMapAction={handleMapAction}
          onZoomChange={handleZoomChange}
          customBuildings={world.customBuildings}
          onRenameCustomBuilding={handleRenameCustomBuilding}
          onAddCustomBuilding={handleAddCustomBuilding}
        /></main> : <main className="map-column">
          <MapCanvas
            world={world}
            level={level}
            selectedId={selectedId}
            tool={tool}
            styleMode={mapStyle}
            mode={mode}
            onSelectSettlement={(settlement) => {
              setSelectedId(settlement.id);
              setActivePanel("inspector");
            }}
            onSelectBuilding={(building) => {
              setToast("Selected building: " + building.name);
            }}
            onOpenLocation={handleOpenLocation}
            onMapAction={handleMapAction}
            onZoomChange={handleZoomChange}
          />
          <StatusBar level={level} tool={tool} zoom={zoom} worldName={world.name} mode={mode} />
        </main>}
        {mapEngine === "studio" && <Inspector
          world={world}
          selected={selectedSettlement}
          activePanel={activePanel}
          mode={mode}
          onUpdateSettlement={handleUpdateSettlement}
          onAddBuilding={handleAddBuilding}
          onOpenLocation={handleOpenLocation}
          onToggleLayer={handleToggleLayer}
          onClearSelection={() => setSelectedId("")}
        />}
      </div>
      {toast && <div className="toast"><Icon name="check" size={15} /> {toast}</div>}
    </div>
  );
}
