import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";

interface AzgaarMapEngineProps {
  seed: number;
}

type EngineStatus = "loading" | "ready" | "error";

const AZGAAR_VERSION = "1.162.0";

export function AzgaarMapEngine({ seed }: AzgaarMapEngineProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [status, setStatus] = useState<EngineStatus>("loading");
  const source = useMemo(() => `/Fantasy-Map-Generator/index.html?seed=${encodeURIComponent(String(seed))}&from=FWS`, [seed]);

  useEffect(() => {
    setStatus("loading");
  }, [source, reloadKey]);

  const handleLoad = (): void => {
    const frame = frameRef.current;
    if (!frame) return;
    let attempts = 0;
    const dismissWelcome = (): void => {
      const dialogButtons = Array.from(frame.contentDocument?.querySelectorAll<HTMLButtonElement>("#dialogs button") ?? []);
      const closeButton = dialogButtons.find((button) => button.offsetParent !== null && button.textContent?.trim() === "Close")
        ?? dialogButtons.find((button) => button.offsetParent !== null && button.getAttribute("aria-label") === "Close");
      closeButton?.click();
    };
    const check = (): void => {
      attempts += 1;
      const map = frame.contentDocument?.querySelector("#map");
      const loading = frame.contentDocument?.querySelector<HTMLElement>("#loading");
      const isLoading = loading && Number.parseFloat(getComputedStyle(loading).opacity || "0") > 0.05;
      if ((map?.querySelector("svg") || map?.querySelector("g")) && !isLoading) {
        dismissWelcome();
        const dismissTimer = window.setInterval(dismissWelcome, 250);
        window.setTimeout(() => window.clearInterval(dismissTimer), 8000);
        setStatus("ready");
        return;
      }
      if (attempts < 30) window.setTimeout(check, 250);
      else setStatus("error");
    };
    check();
  };

  const statusLabel = status === "ready" ? "Generator ready" : status === "error" ? "Generator did not finish" : "Generating world…";

  return (
    <section className="azgaar-engine" aria-label="Azgaar fantasy map generator">
      <iframe
        key={`${source}:${reloadKey}`}
        ref={frameRef}
        className="azgaar-frame"
        src={source}
        title="Azgaar Fantasy Map Generator"
        onLoad={handleLoad}
      />
      <div className="azgaar-engine-chrome">
        <div className="azgaar-engine-title">
          <span className={`azgaar-status-dot is-${status}`} />
          <span><strong>Azgaar map core</strong><small>{statusLabel} · v{AZGAAR_VERSION}</small></span>
        </div>
        <div className="azgaar-engine-actions">
          <button className="azgaar-engine-button" onClick={() => setReloadKey((value) => value + 1)} title="Regenerate the embedded map"><Icon name="refresh" size={15} /> Regenerate</button>
          <a className="azgaar-engine-button" href={source} target="_blank" rel="noreferrer" title="Open the generator in a separate tab"><Icon name="arrow" size={15} /> Open engine</a>
        </div>
      </div>
      <div className="azgaar-engine-note">Real geographic data pipeline: heightmap · coastline · hydrology · biomes · settlements · routes · SVG renderer</div>
    </section>
  );
}

