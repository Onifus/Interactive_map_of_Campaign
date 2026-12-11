import type { MapLevel, ToolId } from "../types";
import { Icon } from "./Icon";

interface StatusBarProps {
  level: MapLevel;
  tool: ToolId;
  zoom: number;
  worldName: string;
  mode: "GM" | "Player";
}

export function StatusBar({ level, tool, zoom, worldName, mode }: StatusBarProps) {
  const toolLabel = tool === "select" ? "Select / pan" : tool === "forest" ? "Forest brush" : tool === "road" ? "Draw route" : tool === "marker" ? "Place marker" : "Add label";
  return (
    <footer className="statusbar">
      <div className="status-left"><span className="status-mode"><Icon name={mode === "GM" ? "spark" : "eye"} size={13} /> {mode}</span><span className="status-separator" /><span>{worldName} / {level}</span><span className="status-separator" /><span className="status-tool">{toolLabel}</span></div>
      <div className="status-right"><span>Cursor <strong>532.4, 342.8</strong></span><span className="status-separator" /><span>Scale <strong>1 : 2 500 000</strong></span><span className="status-separator" /><span>{Math.round(zoom * 100)}%</span></div>
    </footer>
  );
}
