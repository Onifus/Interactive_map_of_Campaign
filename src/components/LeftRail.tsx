import type { ToolId } from "../types";
import { Icon, type IconName } from "./Icon";

interface LeftRailProps {
  tool: ToolId;
  activePanel: "inspector" | "layers";
  onToolChange: (tool: ToolId) => void;
  onPanelChange: (panel: "inspector" | "layers") => void;
  onNewWorld: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const tools: Array<{ id: ToolId; label: string; icon: IconName; shortcut: string }> = [
  { id: "select", label: "Select / pan", icon: "crosshair", shortcut: "V" },
  { id: "forest", label: "Forest brush", icon: "forest", shortcut: "B" },
  { id: "road", label: "Draw route", icon: "route", shortcut: "R" },
  { id: "marker", label: "Place marker", icon: "pin", shortcut: "M" },
  { id: "label", label: "Add label", icon: "type", shortcut: "T" },
];

export function LeftRail({
  tool,
  activePanel,
  onToolChange,
  onPanelChange,
  onNewWorld,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: LeftRailProps) {
  return (
    <aside className="left-rail">
      <div className="rail-section rail-tools">
        {tools.map((item) => (
          <button
            key={item.id}
            className={"rail-button " + (tool === item.id ? "is-active" : "")}
            onClick={() => onToolChange(item.id)}
            title={item.label + " (" + item.shortcut + ")"}
          >
            <Icon name={item.icon} size={19} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      <div className="rail-rule" />
      <div className="rail-section">
        <button className={"rail-button " + (activePanel === "layers" ? "is-active" : "")} onClick={() => onPanelChange("layers")} title="Layers">
          <Icon name="layers" size={19} />
          <span>Layers</span>
        </button>
        <button className="rail-button" title="Map presets"><Icon name="map" size={19} /><span>Presets</span></button>
      </div>
      <div className="rail-rule" />
      <div className="rail-section">
        <button className="rail-button" onClick={onUndo} disabled={!canUndo} title="Undo (Ctrl+Z)"><Icon name="undo" size={18} /><span>Undo</span></button>
        <button className="rail-button" onClick={onRedo} disabled={!canRedo} title="Redo (Ctrl+Shift+Z)"><Icon name="redo" size={18} /><span>Redo</span></button>
      </div>
      <div className="rail-bottom">
        <button className="rail-button" onClick={onNewWorld} title="New world"><Icon name="spark" size={18} /><span>New</span></button>
        <button className={"rail-button " + (activePanel === "inspector" ? "is-active" : "")} onClick={() => onPanelChange("inspector")} title="Inspector"><Icon name="settings" size={18} /><span>Inspect</span></button>
      </div>
    </aside>
  );
}
