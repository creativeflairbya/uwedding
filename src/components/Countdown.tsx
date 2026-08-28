import { useEffect, useState } from "react";

const TARGET = new Date("2026-09-05T00:00:00").getTime();

function diff() {
  const d = Math.max(0, TARGET - Date.now());
  const days = Math.floor(d / 86400000);
  const hours = Math.floor((d / 3600000) % 24);
  const minutes = Math.floor((d / 60000) % 60);
  const seconds = Math.floor((d / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function StringLights({ flip = false }: { flip?: boolean }) {
  const bulbs = 13;
  return (
    <svg
      viewBox="0 0 360 46"
      className="w-full"
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden
    >
      <path
        d="M2 6 Q 180 40 358 6"
        fill="none"
        stroke="rgba(216,180,106,0.35)"
        strokeWidth="0.8"
      />
      {Array.from({ length: bulbs }).map((_, i) => {
        const t = i / (bulbs - 1);
        const x = 2 + t * 356;
        const y = 6 + Math.sin(Math.PI * t) * 30;
        return (
          <g key={i}>
            <line
              x1={x}
              y1={y - 3}
              x2={x}
              y2={y + 2}
              stroke="rgba(216,180,106,0.4)"
              strokeWidth="0.6"
            />
            <circle
              cx={x}
              cy={y + 5}
              r="2.6"
              fill="#fff2c4"
              style={{
                filter: "drop-shadow(0 0 5px rgba(255,236,176,0.95))",
                animation: `twinkle ${1.6 + (i % 5) * 0.35}s ease-in-out ${
                  i * 0.18
                }s infinite`,
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}

export default function Countdown() {
  const [t, setT] = useState(diff());
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);

  const units: [string, number][] = [
    ["Days", t.days],
    ["Hours", t.hours],
    ["Minutes", t.minutes],
    ["Seconds", t.seconds],
  ];

  return (
    <div className="w-full">
      <StringLights />
      <p className="label mt-6 text-center">Counting the Moments</p>
      <h3 className="script gold-text mt-3 text-center text-5xl sm:text-6xl">
        Until We Celebrate
      </h3>
      <p className="serif mt-3 text-center text-base italic text-[#c9c1ad]">
        Saturday · 5th September 2026
      </p>

      <div className="mx-auto mt-8 grid max-w-md grid-cols-4 gap-2.5 sm:gap-4">
        {units.map(([label, val]) => (
          <div key={label} className="flex flex-col items-center">
            <div
              className="relative flex aspect-square w-full items-center justify-center overflow-hidden border border-[#d8b46a]/55"
              style={{
                background:
                  "linear-gradient(160deg, rgba(216,180,106,0.10), rgba(10,16,36,0.2))",
                boxShadow:
                  "inset 0 0 18px rgba(216,180,106,0.12), 0 6px 18px rgba(0,0,0,0.4)",
              }}
            >
              <span className="serif gold-text text-3xl font-medium tabular-nums sm:text-4xl">
                {String(val).padStart(2, "0")}
              </span>
              <span className="pointer-events-none absolute -left-3 -top-3 h-6 w-6 rounded-full bg-amber-200/10 blur-md" />
            </div>
            <span className="cap mt-2 text-[0.55rem] text-[#b9b2a2]">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <StringLights flip />
      </div>
    </div>
  );
}
