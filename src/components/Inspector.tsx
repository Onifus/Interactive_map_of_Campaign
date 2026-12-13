import type { LayerId, Mode, Settlement, WorldData } from "../types";
import { layerLabels } from "../data";
import { Icon } from "./Icon";

interface InspectorProps {
  world: WorldData;
  selected?: Settlement;
  activePanel: "inspector" | "layers";
  mode: Mode;
  onUpdateSettlement: (id: string, patch: Partial<Settlement>) => void;
  onAddBuilding: (id: string) => void;
  onOpenLocation: (settlement: Settlement) => void;
  onToggleLayer: (layer: LayerId) => void;
  onClearSelection: () => void;
}

export function Inspector({
  world,
  selected,
  activePanel,
  mode,
  onUpdateSettlement,
  onAddBuilding,
  onOpenLocation,
  onToggleLayer,
  onClearSelection,
}: InspectorProps) {
  return (
    <aside className="inspector">
      {activePanel === "layers" ? (
        <LayersPanel world={world} onToggleLayer={onToggleLayer} />
      ) : selected ? (
        <SettlementPanel
          settlement={selected}
          mode={mode}
          onUpdate={onUpdateSettlement}
          onAddBuilding={onAddBuilding}
          onOpenLocation={onOpenLocation}
          onClearSelection={onClearSelection}
        />
      ) : (
        <EmptyInspector />
      )}
    </aside>
  );
}

function InspectorHeader({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="inspector-header">
      <div>
        <span className="panel-kicker">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}

interface SettlementPanelProps {
  settlement: Settlement;
  mode: Mode;
  onUpdate: (id: string, patch: Partial<Settlement>) => void;
  onAddBuilding: (id: string) => void;
  onOpenLocation: (settlement: Settlement) => void;
  onClearSelection: () => void;
}

function SettlementPanel({ settlement, mode, onUpdate, onAddBuilding, onOpenLocation, onClearSelection }: SettlementPanelProps) {
  const isReadOnly = mode === "Player";
  return (
    <div className="inspector-content">
      <InspectorHeader eyebrow="Selected place" title="Settlement" action={<button className="quiet-button" onClick={onClearSelection} title="Close inspector">×</button>} />
      <div className="selected-place-banner">
        <div className="place-emblem"><Icon name={settlement.kind === "fortress" ? "castle" : settlement.kind === "village" ? "home" : "town"} size={22} /></div>
        <div><strong>{settlement.kind === "capital" ? "Capital city" : settlement.kind}</strong><span>{settlement.region}</span></div>
        <button className="ghost-square" title="Place settings"><Icon name="more" size={16} /></button>
      </div>

      <label className="field-label">Name</label>
      <input
        className="text-input title-input"
        value={settlement.name}
        readOnly={isReadOnly}
        onChange={(event) => onUpdate(settlement.id, { name: event.target.value })}
      />

      <label className="field-label">Description</label>
      <textarea
        className="text-area"
        value={settlement.description}
        readOnly={isReadOnly}
        onChange={(event) => onUpdate(settlement.id, { description: event.target.value })}
        rows={4}
      />

      <div className="two-column-fields">
        <div><label className="field-label">Population</label><div className="field-with-suffix"><input className="text-input" value={settlement.population.toLocaleString("en-US")} readOnly /><span>people</span></div></div>
        <div><label className="field-label">Scale</label><div className="field-with-suffix"><input className="text-input" value="1 : 12 500" readOnly /><span>km</span></div></div>
      </div>

      <button className="primary-action" onClick={() => onOpenLocation(settlement)}>
        <Icon name="map" size={16} /> Focus in atlas <Icon name="arrow" size={16} />
      </button>

      <div className="inspector-divider" />
      <div className="section-heading"><span>Location data</span><button className="inline-icon" title="Edit location data"><Icon name="settings" size={14} /></button></div>
      <div className="data-list">
        <div><span>Political region</span><strong>{settlement.region}</strong></div>
        <div><span>Map level</span><strong>continuous / settlement</strong></div>
        <div><span>Buildings</span><strong>{settlement.buildings.length} editable</strong></div>
      </div>

      <div className="inspector-divider" />
      <div className="section-heading"><span>Local objects</span><span className="count-badge">{settlement.buildings.length}</span></div>
      <div className="object-list">
        {settlement.buildings.length === 0 && <div className="empty-row">No local buildings yet.</div>}
        {settlement.buildings.map((building) => (
          <div className="object-row" key={building.id}>
            <span className={"object-dot " + building.kind} />
            <span><strong>{building.name}</strong><small>{building.kind}</small></span>
            <Icon name="chevron" size={14} />
          </div>
        ))}
      </div>
      {!isReadOnly && (
        <button className="secondary-action" onClick={() => onAddBuilding(settlement.id)}><Icon name="plus" size={15} /> Add building</button>
      )}

      <div className="inspector-footnote"><Icon name="lock" size={13} /> Changes are stored in this world locally.</div>
    </div>
  );
}

function LayersPanel({ world, onToggleLayer }: { world: WorldData; onToggleLayer: (layer: LayerId) => void }) {
  return (
    <div className="inspector-content">
      <InspectorHeader eyebrow="Workspace" title="Layers" action={<span className="layer-count">{layerLabels.filter((layer) => world.layers[layer.id]).length}/6 on</span>} />
      <p className="panel-description">Control what is visible at this map level. Layers are part of the project state.</p>
      <div className="layer-list">
        {layerLabels.map((layer) => {
          const enabled = world.layers[layer.id];
          return (
            <button key={layer.id} className={"layer-row " + (enabled ? "is-enabled" : "")} onClick={() => onToggleLayer(layer.id)}>
              <span className={"layer-icon layer-" + layer.id}><Icon name={layer.id === "terrain" ? "mountain" : layer.id === "routes" ? "route" : layer.id === "places" ? "pin" : layer.id === "labels" ? "type" : layer.id === "notes" ? "spark" : "globe"} size={16} /></span>
              <span><strong>{layer.label}</strong><small>{layer.note}</small></span>
              <span className="layer-switch">{enabled ? <Icon name="eye" size={15} /> : <Icon name="lock" size={14} />}</span>
            </button>
          );
        })}
      </div>
      <div className="layer-tip"><Icon name="spark" size={15} /><span>Keep GM-only notes in the Notes layer. Player mode automatically hides private annotations.</span></div>
    </div>
  );
}

function EmptyInspector() {
  return (
    <div className="inspector-content empty-inspector">
      <InspectorHeader eyebrow="Inspector" title="Nothing selected" />
      <div className="empty-illustration"><Icon name="crosshair" size={34} /></div>
      <p>Select a settlement or map object to edit its profile, metadata and local detail map.</p>
      <div className="empty-shortcuts">
        <div><span>V</span><small>Select and pan</small></div>
        <div><span>B</span><small>Paint forest</small></div>
        <div><span>R</span><small>Draw route</small></div>
      </div>
    </div>
  );
}
