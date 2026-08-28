import { useState } from "react";

const latticeSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44' viewBox='0 0 44 44'><g fill='none' stroke='#caa85a' stroke-width='0.7' opacity='0.92'><rect x='10' y='10' width='24' height='24'/><rect x='10' y='10' width='24' height='24' transform='rotate(45 22 22)'/><circle cx='22' cy='22' r='3.2'/><circle cx='22' cy='22' r='0.9' fill='#f4e2a6' stroke='none'/><circle cx='0' cy='0' r='2.4'/><circle cx='44' cy='0' r='2.4'/><circle cx='0' cy='44' r='2.4'/><circle cx='44' cy='44' r='2.4'/><path d='M22 0 L22 6 M22 38 L22 44 M0 22 L6 22 M38 22 L44 22' stroke-width='0.5'/></g></svg>`;

const lattice = `url("data:image/svg+xml,${encodeURIComponent(latticeSvg)}")`;

function Medallion({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <g fill="none" stroke="#e8cd86" strokeWidth="0.9">
        <circle cx="30" cy="30" r="18" />
        <circle cx="30" cy="30" r="12" />
        <circle cx="30" cy="30" r="4" fill="#f4e2a6" stroke="none" />
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M30 30 L30 8"
            transform={`rotate(${i * 30} 30 30)`}
            strokeWidth="0.5"
            opacity="0.7"
          />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={`p${i}`}
            d="M30 12 q 4 6 0 12 q -4 -6 0 -12"
            transform={`rotate(${i * 45} 30 30)`}
          />
        ))}
      </g>
    </svg>
  );
}

export default function Gate({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const [fading, setFading] = useState(false);

  const handle = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => setFading(true), 1250);
    setTimeout(onEnter, 2150);
  };

  return (
    <div
      onClick={handle}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center transition-opacity duration-[900ms] ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(120% 80% at 50% 40%, #12193a 0%, #0a1024 40%, #05060d 100%)",
      }}
    >
      {/* ambient sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-amber-200"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37 + 8) % 100}%`,
              width: `${(i % 3) + 1}px`,
              height: `${(i % 3) + 1}px`,
              opacity: 0.5,
              boxShadow: "0 0 6px rgba(244,226,166,0.9)",
              animation: `twinkle ${2 + (i % 4)}s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="mb-7 text-center">
        <p
          className="serif text-lg uppercase tracking-[0.32em] text-[#f4e2a6]"
          style={{
            textShadow: "0 0 18px rgba(216,180,106,0.75)",
            animation: "softPulse 2.6s ease-in-out infinite",
          }}
        >
          Click to enter
        </p>
        <p className="serif mt-2 text-sm italic text-[#b9b2a2]">
          Open the doors to the celebration
        </p>
      </div>

      <div className="gate-stage relative anim-float" style={{ width: "min(76vw, 300px)" }}>
        {/* warm light behind doors */}
        <div
          className="gate-arch absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 50% 45%, rgba(255,236,176,0.9), rgba(216,180,106,0.35) 45%, rgba(10,16,36,0) 75%)",
            filter: "blur(2px)",
          }}
        />

        <div
          className={`gate-doors gate-arch relative overflow-hidden ${
            opening ? "gate-open" : ""
          }`}
          style={{
            aspectRatio: "360 / 612",
            boxShadow:
              "0 30px 80px rgba(0,0,0,0.7), inset 0 0 60px rgba(0,0,0,0.6)",
          }}
        >
          {/* LEFT DOOR */}
          <div
            className="door door-left absolute inset-y-0 left-0 w-1/2"
            style={{
              backgroundColor: "#070912",
              backgroundImage: `linear-gradient(105deg, rgba(0,0,0,0.55), rgba(216,180,106,0.05) 60%, rgba(0,0,0,0.65)), ${lattice}`,
              backgroundSize: "auto, 40px 40px",
              boxShadow:
                "inset -2px 0 0 rgba(244,226,166,0.85), inset -10px 0 18px rgba(0,0,0,0.7), inset 8px 0 18px rgba(0,0,0,0.55)",
            }}
          >
            <Medallion className="absolute left-1/2 top-[15%] h-12 w-12 -translate-x-1/2 opacity-90" />
            <span
              className="absolute right-[-7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, #fff4d2, #d8b46a 55%, #8a6526)",
                animation: "pulseGlow 2.4s ease-in-out infinite",
              }}
            />
          </div>

          {/* RIGHT DOOR */}
          <div
            className="door door-right absolute inset-y-0 right-0 w-1/2"
            style={{
              backgroundColor: "#070912",
              backgroundImage: `linear-gradient(255deg, rgba(0,0,0,0.55), rgba(216,180,106,0.05) 60%, rgba(0,0,0,0.65)), ${lattice}`,
              backgroundSize: "auto, 40px 40px",
              boxShadow:
                "inset 2px 0 0 rgba(244,226,166,0.85), inset 10px 0 18px rgba(0,0,0,0.7), inset -8px 0 18px rgba(0,0,0,0.55)",
            }}
          >
            <Medallion className="absolute left-1/2 top-[15%] h-12 w-12 -translate-x-1/2 opacity-90" />
            <span
              className="absolute left-[-7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 30%, #fff4d2, #d8b46a 55%, #8a6526)",
                animation: "pulseGlow 2.4s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        {/* ornate frame */}
        <svg
          viewBox="0 0 360 612"
          className="pointer-events-none absolute inset-0 h-full w-full"
          style={{ filter: "drop-shadow(0 0 10px rgba(216,180,106,0.4))" }}
          aria-hidden
        >
          <defs>
            <linearGradient id="frameG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6e6b0" />
              <stop offset="50%" stopColor="#d8b46a" />
              <stop offset="100%" stopColor="#9a7330" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#frameG)">
            <path d="M5 611 L5 205 A175 200 0 0 1 355 205 L355 611" strokeWidth="2.4" />
            <path d="M14 611 L14 212 A166 189 0 0 1 346 212 L346 611" strokeWidth="1.1" opacity="0.85" />
            <path d="M22 611 L22 219 A158 181 0 0 1 338 219 L338 611" strokeWidth="0.6" opacity="0.5" />
            <line x1="180" y1="40" x2="180" y2="611" strokeWidth="1.4" />
            <line x1="180" y1="40" x2="180" y2="611" strokeWidth="0.5" opacity="0.6" transform="translate(2,0)" />
            <rect x="2" y="250" width="7" height="30" fill="url(#frameG)" stroke="none" />
            <rect x="2" y="430" width="7" height="30" fill="url(#frameG)" stroke="none" />
            <rect x="351" y="250" width="7" height="30" fill="url(#frameG)" stroke="none" />
            <rect x="351" y="430" width="7" height="30" fill="url(#frameG)" stroke="none" />
          </g>
          <g transform="translate(180 30)">
            <circle r="9" fill="#0a1024" stroke="url(#frameG)" strokeWidth="1.2" />
            <path
              d="M0 -12 L2.5 -3 L12 0 L2.5 3 L0 12 L-2.5 3 L-12 0 L-2.5 -3 Z"
              fill="#f4e2a6"
            />
          </g>
          <rect x="176" y="596" width="8" height="8" transform="rotate(45 180 600)" fill="#d8b46a" />
        </svg>
      </div>

      <div className="mt-7 flex items-center gap-3 text-[#d8b46a]">
        <span style={{ animation: "twinkle 2s ease-in-out infinite" }}>✦</span>
        <span
          className="cap text-[0.7rem] text-amber-100/90"
          style={{ animation: "softPulse 2.6s ease-in-out infinite" }}
        >
          Click the gate
        </span>
        <span style={{ animation: "twinkle 2s ease-in-out 0.6s infinite" }}>✦</span>
      </div>
    </div>
  );
}
