import type { SVGProps } from "react";

export type IconName =
  | "globe"
  | "layers"
  | "map"
  | "brush"
  | "route"
  | "pin"
  | "type"
  | "search"
  | "settings"
  | "download"
  | "upload"
  | "undo"
  | "redo"
  | "chevron"
  | "crosshair"
  | "plus"
  | "minus"
  | "compass"
  | "moon"
  | "sun"
  | "eye"
  | "lock"
  | "spark"
  | "arrow"
  | "home"
  | "mountain"
  | "forest"
  | "town"
  | "castle"
  | "more"
  | "check"
  | "external"
  | "refresh";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 18, ...props }: IconProps) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const content = (() => {
    switch (name) {
      case "globe":
        return <><circle {...common} cx="12" cy="12" r="8.5" /><path {...common} d="M3.7 12h16.6M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5S14.3 18.1 12 20.5C9.7 18.1 8.6 15.3 8.6 12S9.7 5.9 12 3.5Z" /></>;
      case "layers":
        return <><path {...common} d="m3.7 8.2 8.3-4.5 8.3 4.5-8.3 4.5-8.3-4.5Z" /><path {...common} d="m5.4 12.2-1.7.9 8.3 4.5 8.3-4.5-1.7-.9M5.4 16.3l-1.7.9 8.3 4.5 8.3-4.5-1.7-.9" /></>;
      case "map":
        return <><path {...common} d="M3.5 5.2 8.7 3l6.6 2.6L20.5 3v15.8l-5.2 2.2-6.6-2.6-5.2 2.2V5.2Z" /><path {...common} d="M8.7 3v15.4M15.3 5.6V21" /></>;
      case "brush":
        return <><path {...common} d="m14.7 4.1 5.2 5.2-8.6 8.6-4.6-.6.7-4.6 7.3-8.6Z" /><path {...common} d="m4.2 18.8 2.2.2.8-1.7c-1.3-.1-2.5.4-3 1.5Z" /></>;
      case "route":
        return <><circle {...common} cx="6" cy="6.4" r="2" /><circle {...common} cx="18" cy="17.6" r="2" /><path {...common} d="M7.6 8c1.8 3.1 3.5 1.9 4.9 4.2 1.5 2.5 3.4 1.4 5.1 3.8" /></>;
      case "pin":
        return <><path {...common} d="M12 21s5.3-5.5 5.3-10a5.3 5.3 0 1 0-10.6 0c0 4.5 5.3 10 5.3 10Z" /><circle {...common} cx="12" cy="11" r="1.8" /></>;
      case "type":
        return <><path {...common} d="M5 5h14M12 5v14M8.5 19h7" /></>;
      case "search":
        return <><circle {...common} cx="10.8" cy="10.8" r="5.8" /><path {...common} d="m15.2 15.2 4.4 4.4" /></>;
      case "settings":
        return <><circle {...common} cx="12" cy="12" r="3" /><path {...common} d="m19.4 15.1 1.1 1.9-1.9 1.9-1.9-1.1a7.7 7.7 0 0 1-2.1 1.2l-.4 2.1h-2.7l-.4-2.1a7.7 7.7 0 0 1-2.1-1.2l-1.9 1.1-1.9-1.9 1.1-1.9a7.7 7.7 0 0 1-1.2-2.1l-2.1-.4V9.9l2.1-.4a7.7 7.7 0 0 1 1.2-2.1L6.2 5.5l1.9-1.9L10 4.7a7.7 7.7 0 0 1 2.1-1.2l.4-2.1h2.7l.4 2.1a7.7 7.7 0 0 1 2.1 1.2l1.9-1.1 1.9 1.9-1.1 1.9a7.7 7.7 0 0 1 1.2 2.1l2.1.4v2.7l-2.1.4a7.7 7.7 0 0 1-1.2 2.1Z" transform="scale(.78) translate(3.4 3.4)" /></>;
      case "download":
        return <><path {...common} d="M12 3v11M8.5 10.5 12 14l3.5-3.5M4.5 17v2.8h15V17" /></>;
      case "upload":
        return <><path {...common} d="M12 14V3M8.5 6.5 12 3l3.5 3.5M4.5 17v2.8h15V17" /></>;
      case "undo":
        return <><path {...common} d="M9 7 4.5 11 9 15" /><path {...common} d="M5 11h7.2a5.8 5.8 0 0 1 5.8 5.8v.7" /></>;
      case "redo":
        return <><path {...common} d="m15 7 4.5 4-4.5 4" /><path {...common} d="M19 11h-7.2A5.8 5.8 0 0 0 6 16.8v.7" /></>;
      case "chevron":
        return <path {...common} d="m8 10 4 4 4-4" />;
      case "crosshair":
        return <><circle {...common} cx="12" cy="12" r="4.3" /><path {...common} d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3" /></>;
      case "plus":
        return <><path {...common} d="M12 5v14M5 12h14" /></>;
      case "minus":
        return <path {...common} d="M5 12h14" />;
      case "compass":
        return <><circle {...common} cx="12" cy="12" r="8.7" /><path {...common} d="m15.4 8.6-2.2 4.6-4.6 2.2 2.2-4.6 4.6-2.2Z" /></>;
      case "moon":
        return <path {...common} d="M19.5 15.1A7.8 7.8 0 0 1 8.9 4.5 8.7 8.7 0 1 0 19.5 15.1Z" />;
      case "sun":
        return <><circle {...common} cx="12" cy="12" r="3.3" /><path {...common} d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" /></>;
      case "eye":
        return <><path {...common} d="M3.5 12s3.2-5 8.5-5 8.5 5 8.5 5-3.2 5-8.5 5-8.5-5-8.5-5Z" /><circle {...common} cx="12" cy="12" r="2" /></>;
      case "lock":
        return <><rect {...common} x="5.5" y="10" width="13" height="10" rx="1.7" /><path {...common} d="M8.4 10V7.4a3.6 3.6 0 0 1 7.2 0V10" /></>;
      case "spark":
        return <><path {...common} d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" /><path {...common} d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>;
      case "arrow":
        return <path {...common} d="M5 12h13M13.5 7.5 18 12l-4.5 4.5" />;
      case "home":
        return <><path {...common} d="m3.5 10.5 8.5-7 8.5 7" /><path {...common} d="M5.5 9.5V20h13V9.5M9.5 20v-6h5v6" /></>;
      case "mountain":
        return <><path {...common} d="m3.5 19 5.5-9 3.3 5 2.6-3.5 5.6 7.5H3.5Z" /><path {...common} d="m9 10 1.4-2.3 1.4 2.3" /></>;
      case "forest":
        return <><path {...common} d="m8 20 2-7H7.2L12 4l4.8 9H14l2 7M7 20h10" /></>;
      case "town":
        return <><path {...common} d="M4.5 20V9l4-2v13M9 20V5l4-2v17M13 20v-8l4-2v10M3 20h16" /><path {...common} d="M7 12h1M7 15h1M11 8h1M11 11h1M15 14h1" /></>;
      case "castle":
        return <><path {...common} d="M4 20V8l3 2V7l3 2V5l2 2 2-2v4l3-2v3l3-2v12H4Z" /><path {...common} d="M9 20v-5h6v5" /></>;
      case "more":
        return <><circle fill="currentColor" cx="5" cy="12" r="1.3" /><circle fill="currentColor" cx="12" cy="12" r="1.3" /><circle fill="currentColor" cx="19" cy="12" r="1.3" /></>;
      case "check":
        return <path {...common} d="m5 12.5 4.2 4.2L19 7" />;
      case "external":
        return <><path {...common} d="M14 4h6v6M20 4l-9 9" /><path {...common} d="M18 13v5H5V5h5" /></>;
      case "refresh":
        return <><path {...common} d="M19 8.5A7.5 7.5 0 1 0 19.2 15" /><path {...common} d="M19 4.5v4h-4" /></>;
    }
  })();

  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...props}>{content}</svg>;
}

