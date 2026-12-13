import { useRef } from "react";
import type { MapEngine, MapLevel, MapStyle, Mode, Settlement } from "../types";
import { Icon } from "./Icon";

interface TopBarProps {
  worldName: string;
  mode: Mode;
  mapStyle: MapStyle;
  level: MapLevel;
  query: string;
  searchResults: Settlement[];
  savedLabel: string;
  engine: MapEngine;
  onModeChange: (mode: Mode) => void;
  onEngineChange: (engine: MapEngine) => void;
  onStyleChange: (style: MapStyle) => void;
  onLevelChange: (level: MapLevel) => void;
  onQueryChange: (query: string) => void;
  onSearchResult: (settlement: Settlement) => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export function TopBar({
  worldName,
  mode,
  mapStyle,
  level,
  query,
  searchResults,
  savedLabel,
  engine,
  onModeChange,
  onEngineChange,
  onStyleChange,
  onLevelChange,
  onQueryChange,
  onSearchResult,
  onExport,
  onImport,
}: TopBarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  return (
    <header className="topbar">
      <div className="brand-lockup">
        <div className="brand-mark"><span /><span /><span /></div>
        <div>
          <strong>FANTASY WORLD</strong>
          <small>STUDIO</small>
        </div>
      </div>

      <div className="topbar-divider" />

      <nav className="breadcrumb" aria-label="Map level">
        <button className={level === "world" ? "is-current" : ""} onClick={() => onLevelChange("world")}>World</button>
        <Icon name="chevron" size={13} />
        <button className={level === "region" ? "is-current" : ""} onClick={() => onLevelChange("region")}>The Crownlands</button>
        <Icon name="chevron" size={13} />
        <button className={level === "location" ? "is-current" : ""} onClick={() => onLevelChange("location")}>Aurelia</button>
      </nav>

      <div className="engine-toggle" aria-label="Map engine">
        <button className={engine === "azgaar" ? "is-active" : ""} onClick={() => onEngineChange("azgaar")} title="Use the integrated Azgaar map generator">Azgaar core</button>
        <button className={engine === "studio" ? "is-active" : ""} onClick={() => onEngineChange("studio")} title="Use the Fantasy World Studio editor">Studio shell</button>
      </div>

      <div className="topbar-spacer" />

      <div className="save-state"><span className="save-dot" /> {savedLabel}</div>

      <div className="topbar-actions">
        <button className="icon-button" onClick={onExport} title="Exportovat svět"><Icon name="download" size={17} /></button>
        <button className="icon-button" onClick={() => fileInputRef.current?.click()} title="Importovat svět"><Icon name="upload" size={17} /></button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,.fws.json"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) onImport(file);
            event.currentTarget.value = "";
          }}
        />
        <button className="icon-button" title="Nastavení"><Icon name="settings" size={17} /></button>
      </div>

      <div className="mode-toggle" aria-label="View mode">
        <button className={mode === "GM" ? "is-active" : ""} onClick={() => onModeChange("GM")}>GM</button>
        <button className={mode === "Player" ? "is-active" : ""} onClick={() => onModeChange("Player")}>Player</button>
      </div>

      <button className="style-switch" onClick={() => onStyleChange(mapStyle === "ink" ? "parchment" : "ink")} title="Přepnout mapový styl">
        <Icon name={mapStyle === "ink" ? "moon" : "sun"} size={15} />
        <span>{mapStyle === "ink" ? "Ink" : "Parchment"}</span>
      </button>

      <div className="avatar">V</div>

      <div className="global-search">
        <Icon name="search" size={16} />
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search atlas..."
          aria-label="Search atlas"
        />
        {query && searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((settlement) => (
              <button key={settlement.id} onClick={() => onSearchResult(settlement)}>
                <span className="search-result-icon"><Icon name={settlement.kind === "fortress" ? "castle" : settlement.kind === "village" ? "home" : "town"} size={14} /></span>
                <span><strong>{settlement.name}</strong><small>{settlement.region}</small></span>
                <Icon name="arrow" size={14} />
              </button>
            ))}
          </div>
        )}
      </div>

      <span className="world-name" title={worldName}>{worldName}</span>
    </header>
  );
}

