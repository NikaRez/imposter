import "./background.css";

// Palettes from the Claude Design handoff. Default is "Midnight ink" because
// it harmonizes with the app's purple/navy UI. Swap PALETTE to one of:
// "Cool case file" (teal) · "Warm desk lamp" (amber) · "Midnight ink" (indigo).
const PALETTES = {
  "Cool case file": {
    bg1: "#16242a", bg2: "#25353b", bg3: "#3a4a4f",
    accent: "#4fb3a6", accent2: "#e7b15a", paper: "#f3ead4", string: "#c0432f",
  },
  "Warm desk lamp": {
    bg1: "#241a16", bg2: "#3a2820", bg3: "#52392b",
    accent: "#5bb0c9", accent2: "#f0b552", paper: "#f5ecd8", string: "#cf4b34",
  },
  "Midnight ink": {
    bg1: "#12161f", bg2: "#1d2433", bg3: "#2c3650",
    accent: "#7c8cff", accent2: "#e7b15a", paper: "#eef0f6", string: "#d24a5e",
  },
};

const PALETTE = "Cool case file";

// Static decorative markup copied faithfully from the design. It reads colors
// from the CSS variables set on the wrapper below.
const INNER = `
  <div style="position: absolute; inset: 0; opacity: 0.5; mix-blend-mode: overlay; background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1.4px); background-size: 7px 7px;"></div>

  <div style="position: absolute; left: 50%; top: 40%; width: 130vmax; height: 130vmax; transform: translate(-50%,-50%); pointer-events: none; background: radial-gradient(circle at center, var(--accent2) 0%, rgba(231,177,90,0.10) 26%, rgba(231,177,90,0) 52%); opacity: 0.22; animation: imp-flicker 7s ease-in-out infinite;"></div>

  <div style="position: absolute; left: 50%; top: -40%; width: 60vmax; height: 150vmax; transform-origin: 50% 0%; pointer-events: none; background: linear-gradient(to bottom, rgba(255,240,210,0.10), rgba(255,240,210,0) 70%); filter: blur(18px); animation: imp-sweep 16s ease-in-out infinite;"></div>

  <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;">
    <g stroke="var(--string)" stroke-width="1.4" vector-effect="non-scaling-stroke" fill="none" opacity="0.55" stroke-linecap="round">
      <path d="M 8 16 Q 22 26 9 40" />
      <path d="M 9 40 Q 26 50 13 70" />
      <path d="M 13 70 Q 30 74 9 88" />
      <path d="M 90 14 Q 76 24 93 34" />
      <path d="M 93 34 Q 74 46 91 64" />
      <path d="M 91 64 Q 78 78 92 88" />
      <path d="M 8 16 Q 50 6 90 14" opacity="0.4" />
    </g>
  </svg>

  <div style="position: absolute; left: 4%; top: 8%; --tilt: -7deg; animation: imp-bob 9s ease-in-out infinite;">
    <div style="position: relative; width: 132px; padding: 14px 13px 16px; background: var(--paper); border-radius: 4px; box-shadow: 0 14px 26px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(0,0,0,0.04);">
      <div style="position: absolute; top: -7px; left: 50%; width: 14px; height: 14px; transform: translateX(-50%); border-radius: 50%; background: var(--string); box-shadow: 0 3px 5px rgba(0,0,0,0.4), inset -2px -2px 3px rgba(0,0,0,0.25);"></div>
      <div style="height: 56px; border-radius: 3px; background-image: repeating-linear-gradient(45deg, rgba(0,0,0,0.10) 0 7px, rgba(0,0,0,0.04) 7px 14px); margin-bottom: 10px;"></div>
      <div style="height: 7px; width: 86%; border-radius: 4px; background: rgba(40,32,20,0.28); margin-bottom: 6px;"></div>
      <div style="height: 7px; width: 60%; border-radius: 4px; background: rgba(40,32,20,0.20);"></div>
    </div>
  </div>

  <div style="position: absolute; left: 6%; top: 36%; --tilt: 5deg; animation: imp-bob 11s ease-in-out infinite 0.6s;">
    <div style="position: relative; width: 116px; padding: 13px 13px 14px; background: var(--paper); border-radius: 4px; box-shadow: 0 14px 26px rgba(0,0,0,0.4);">
      <div style="position: absolute; top: -7px; left: 50%; width: 14px; height: 14px; transform: translateX(-50%); border-radius: 50%; background: var(--accent); box-shadow: 0 3px 5px rgba(0,0,0,0.4), inset -2px -2px 3px rgba(0,0,0,0.25);"></div>
      <div style="height: 7px; width: 90%; border-radius: 4px; background: rgba(40,32,20,0.26); margin-bottom: 6px;"></div>
      <div style="height: 7px; width: 70%; border-radius: 4px; background: rgba(40,32,20,0.18); margin-bottom: 6px;"></div>
      <div style="height: 7px; width: 80%; border-radius: 4px; background: rgba(40,32,20,0.22);"></div>
    </div>
  </div>

  <div style="position: absolute; left: 5%; top: 64%; --tilt: -4deg; animation: imp-bob 10s ease-in-out infinite 1.2s;">
    <div style="position: relative; width: 120px; padding: 13px; background: var(--paper); border-radius: 4px; box-shadow: 0 14px 26px rgba(0,0,0,0.4);">
      <div style="position: absolute; top: -7px; left: 50%; width: 14px; height: 14px; transform: translateX(-50%); border-radius: 50%; background: var(--string); box-shadow: 0 3px 5px rgba(0,0,0,0.4), inset -2px -2px 3px rgba(0,0,0,0.25);"></div>
      <div style="height: 50px; border-radius: 3px; background-image: repeating-linear-gradient(45deg, rgba(0,0,0,0.10) 0 7px, rgba(0,0,0,0.04) 7px 14px);"></div>
    </div>
  </div>

  <div style="position: absolute; right: 4%; top: 10%; --tilt: 6deg; animation: imp-bob 12s ease-in-out infinite 0.3s;">
    <div style="position: relative; width: 124px; padding: 13px; background: var(--paper); border-radius: 4px; box-shadow: 0 14px 26px rgba(0,0,0,0.4);">
      <div style="position: absolute; top: -7px; left: 50%; width: 14px; height: 14px; transform: translateX(-50%); border-radius: 50%; background: var(--accent); box-shadow: 0 3px 5px rgba(0,0,0,0.4), inset -2px -2px 3px rgba(0,0,0,0.25);"></div>
      <div style="height: 7px; width: 88%; border-radius: 4px; background: rgba(40,32,20,0.26); margin-bottom: 6px;"></div>
      <div style="height: 7px; width: 55%; border-radius: 4px; background: rgba(40,32,20,0.18); margin-bottom: 10px;"></div>
      <div style="display: flex; gap: 5px;">
        <div style="width: 30px; height: 30px; border-radius: 50%; background: rgba(40,32,20,0.12); border: 2px dashed rgba(40,32,20,0.3);"></div>
        <div style="width: 30px; height: 30px; border-radius: 50%; background: var(--accent); opacity: 0.5;"></div>
      </div>
    </div>
  </div>

  <div style="position: absolute; right: 5%; top: 40%; --tilt: -6deg; animation: imp-bob 10.5s ease-in-out infinite 0.9s;">
    <div style="position: relative; width: 112px; padding: 13px; background: var(--paper); border-radius: 4px; box-shadow: 0 14px 26px rgba(0,0,0,0.4);">
      <div style="position: absolute; top: -7px; left: 50%; width: 14px; height: 14px; transform: translateX(-50%); border-radius: 50%; background: var(--string); box-shadow: 0 3px 5px rgba(0,0,0,0.4), inset -2px -2px 3px rgba(0,0,0,0.25);"></div>
      <div style="height: 7px; width: 80%; border-radius: 4px; background: rgba(40,32,20,0.24); margin-bottom: 6px;"></div>
      <div style="height: 7px; width: 65%; border-radius: 4px; background: rgba(40,32,20,0.18);"></div>
    </div>
  </div>

  <div style="position: absolute; right: 6%; top: 67%; --tilt: 4deg; animation: imp-bob 11.5s ease-in-out infinite 1.5s;">
    <div style="position: relative; width: 120px; padding: 13px; background: var(--paper); border-radius: 4px; box-shadow: 0 14px 26px rgba(0,0,0,0.4);">
      <div style="position: absolute; top: -7px; left: 50%; width: 14px; height: 14px; transform: translateX(-50%); border-radius: 50%; background: var(--accent); box-shadow: 0 3px 5px rgba(0,0,0,0.4), inset -2px -2px 3px rgba(0,0,0,0.25);"></div>
      <div style="height: 48px; border-radius: 3px; background-image: repeating-linear-gradient(45deg, rgba(0,0,0,0.10) 0 7px, rgba(0,0,0,0.04) 7px 14px); margin-bottom: 9px;"></div>
      <div style="height: 7px; width: 72%; border-radius: 4px; background: rgba(40,32,20,0.22);"></div>
    </div>
  </div>

  <div style="position: absolute; left: 16%; top: 58%; --dx: 60px; --dy: -44px; --r: -12deg; animation: imp-drift 22s ease-in-out infinite;">
    <div style="position: relative; width: 96px; height: 96px;">
      <div style="position: absolute; inset: 0; border-radius: 50%; border: 7px solid var(--accent); background: radial-gradient(circle at 34% 30%, rgba(255,255,255,0.22), rgba(255,255,255,0.04) 55%, rgba(255,255,255,0) 70%); box-shadow: 0 10px 24px rgba(0,0,0,0.35);"></div>
      <div style="position: absolute; right: -26px; bottom: -22px; width: 16px; height: 52px; border-radius: 8px; background: var(--accent); transform: rotate(-45deg); box-shadow: 0 6px 12px rgba(0,0,0,0.35);"></div>
    </div>
  </div>

  <div style="position: absolute; left: 70%; top: 22%; --dx: -50px; --dy: 40px; --r: 18deg; animation: imp-drift 28s ease-in-out infinite 2s; opacity: 0.85;">
    <div style="position: relative; width: 64px; height: 64px;">
      <div style="position: absolute; inset: 0; border-radius: 50%; border: 5px solid var(--accent2); background: radial-gradient(circle at 34% 30%, rgba(255,255,255,0.20), rgba(255,255,255,0) 65%); box-shadow: 0 8px 18px rgba(0,0,0,0.3);"></div>
      <div style="position: absolute; right: -18px; bottom: -15px; width: 11px; height: 36px; border-radius: 6px; background: var(--accent2); transform: rotate(-45deg);"></div>
    </div>
  </div>

  <div style="position: absolute; left: 42%; top: 78%; --dx: 36px; --dy: -28px; --r: 6deg; animation: imp-drift 25s ease-in-out infinite 1s; opacity: 0.7;">
    <div style="position: relative; width: 50px; height: 50px;">
      <div style="position: absolute; inset: 0; border-radius: 50%; border: 4px solid var(--accent); background: radial-gradient(circle at 34% 30%, rgba(255,255,255,0.18), rgba(255,255,255,0) 65%);"></div>
      <div style="position: absolute; right: -14px; bottom: -12px; width: 9px; height: 28px; border-radius: 5px; background: var(--accent); transform: rotate(-45deg);"></div>
    </div>
  </div>

  <div style="position: absolute; left: 30%; top: 30%; width: 12px; height: 12px; border-radius: 50%; background: var(--accent2); animation: imp-pulse 4.5s ease-in-out infinite;"></div>
  <div style="position: absolute; left: 66%; top: 60%; width: 10px; height: 10px; border-radius: 50%; background: var(--accent); animation: imp-pulse 5.5s ease-in-out infinite 1.4s;"></div>
  <div style="position: absolute; left: 54%; top: 18%; width: 8px; height: 8px; border-radius: 50%; background: var(--string); animation: imp-pulse 6s ease-in-out infinite 0.7s;"></div>

  <div style="position: absolute; left: 24%; bottom: 6%; width: 5px; height: 5px; border-radius: 50%; background: #fff; --mo: 0.5; --mx: 24px; animation: imp-mote 14s linear infinite;"></div>
  <div style="position: absolute; left: 38%; bottom: 4%; width: 4px; height: 4px; border-radius: 50%; background: #fff; --mo: 0.4; --mx: -18px; animation: imp-mote 18s linear infinite 2s;"></div>
  <div style="position: absolute; left: 52%; bottom: 8%; width: 6px; height: 6px; border-radius: 50%; background: #fff; --mo: 0.35; --mx: 30px; animation: imp-mote 16s linear infinite 4s;"></div>
  <div style="position: absolute; left: 60%; bottom: 5%; width: 4px; height: 4px; border-radius: 50%; background: #fff; --mo: 0.5; --mx: -22px; animation: imp-mote 20s linear infinite 1s;"></div>
  <div style="position: absolute; left: 72%; bottom: 7%; width: 5px; height: 5px; border-radius: 50%; background: #fff; --mo: 0.4; --mx: 16px; animation: imp-mote 15s linear infinite 3.5s;"></div>
  <div style="position: absolute; left: 46%; bottom: 3%; width: 4px; height: 4px; border-radius: 50%; background: #fff; --mo: 0.45; --mx: -28px; animation: imp-mote 19s linear infinite 5s;"></div>

  <div style="position: absolute; inset: 0; pointer-events: none; background: radial-gradient(115% 105% at 50% 42%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.55) 100%); opacity: 0.85;"></div>
`;

export default function Background() {
  const p = PALETTES[PALETTE];
  const style = {
    "--bg1": p.bg1,
    "--bg2": p.bg2,
    "--bg3": p.bg3,
    "--accent": p.accent,
    "--accent2": p.accent2,
    "--paper": p.paper,
    "--string": p.string,
    background: `radial-gradient(120% 95% at 50% 38%, ${p.bg3} 0%, ${p.bg2} 42%, ${p.bg1} 100%)`,
  };
  return (
    <div
      className="imp-bg"
      aria-hidden="true"
      style={style}
      dangerouslySetInnerHTML={{ __html: INNER }}
    />
  );
}
