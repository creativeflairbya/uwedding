export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="gold-rule h-px w-12 sm:w-16" />
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
        <g fill="none" stroke="#d8b46a" strokeWidth="1">
          <rect x="3" y="3" width="8" height="8" transform="rotate(45 7 7)" />
          <rect x="4.6" y="4.6" width="4.8" height="4.8" transform="rotate(45 7 7)" />
        </g>
        <circle cx="7" cy="7" r="1.1" fill="#f4e2a6" />
      </svg>
      <span className="gold-rule h-px w-12 sm:w-16" />
    </div>
  );
}

export function Corner({
  flipX = false,
  flipY = false,
  className = "",
}: {
  flipX?: boolean;
  flipY?: boolean;
  className?: string;
}) {
  const tx = flipX ? -1 : 1;
  const ty = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      aria-hidden
      style={{ transform: `scale(${tx}, ${ty})` }}
    >
      <defs>
        <linearGradient id={`cg-${flipX}-${flipY}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6e6b0" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#d8b46a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8a6526" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={`url(#cg-${flipX}-${flipY})`}
        strokeWidth="1.1"
        strokeLinecap="round"
      >
        <path d="M6 6 C 70 8, 120 30, 138 92 C 110 70, 70 64, 40 78 C 70 60, 96 50, 110 30 C 80 40, 40 36, 6 6 Z" />
        <path d="M10 10 C 58 14, 96 34, 112 78" />
        <path d="M16 16 C 50 22, 78 38, 92 66" />
        <path d="M40 78 C 30 64, 30 48, 46 42 C 60 38, 70 50, 62 62 C 56 70, 46 68, 48 58" />
        <path d="M70 64 C 64 54, 66 42, 78 40 C 88 39, 92 50, 84 56" />
        <circle cx="22" cy="22" r="6.5" />
        <circle cx="22" cy="22" r="2.4" fill="#f4e2a6" stroke="none" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path
            key={a}
            d="M22 22 q 5 -9 0 -14 q -5 5 0 14"
            transform={`rotate(${a} 22 22)`}
          />
        ))}
        <circle cx="58" cy="30" r="3" />
        <circle cx="86" cy="40" r="2.4" />
        <circle cx="112" cy="56" r="2" />
        <circle cx="30" cy="50" r="1.1" fill="#f4e2a6" stroke="none" />
        <circle cx="50" cy="58" r="1.1" fill="#f4e2a6" stroke="none" />
        <circle cx="74" cy="52" r="1.1" fill="#f4e2a6" stroke="none" />
        <circle cx="98" cy="48" r="1.1" fill="#f4e2a6" stroke="none" />
        <path d="M4 30 L4 4 L30 4" strokeWidth="0.8" opacity="0.7" />
        <path d="M10 40 L10 10 L40 10" strokeWidth="0.6" opacity="0.5" />
      </g>
    </svg>
  );
}

export function Diamond({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" aria-hidden>
      <rect
        x="2"
        y="2"
        width="6"
        height="6"
        transform="rotate(45 5 5)"
        fill="#d8b46a"
      />
    </svg>
  );
}

/* ---------- traditional page frame (fixed) ---------- */
function FrameCorner({
  flipX = false,
  flipY = false,
  pos,
}: {
  flipX?: boolean;
  flipY?: boolean;
  pos: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`absolute h-12 w-12 sm:h-16 sm:w-16 ${pos}`}
      aria-hidden
      style={{
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
        animation: "borderShimmer 4s ease-in-out infinite",
      }}
    >
      <g fill="none" stroke="#d8b46a" strokeWidth="1" strokeLinecap="round">
        <path d="M4 28 L4 4 L28 4" />
        <path d="M9 30 L9 9 L30 9" opacity="0.6" />
        <path d="M14 14 C 34 14, 50 24, 58 46 C 44 34, 28 32, 18 40 C 30 30, 40 26, 46 18 C 34 22, 22 20, 14 14 Z" />
        <circle cx="16" cy="16" r="2.2" fill="#f4e2a6" stroke="none" />
        <path d="M16 16 q 3 -6 0 -9 q -3 3 0 9" transform="rotate(45 16 16)" />
        <path d="M16 16 q 3 -6 0 -9 q -3 3 0 9" transform="rotate(135 16 16)" />
        <circle cx="34" cy="22" r="1.4" fill="#f4e2a6" stroke="none" />
        <circle cx="46" cy="32" r="1.1" fill="#f4e2a6" stroke="none" />
      </g>
    </svg>
  );
}

export function Frame() {
  const edge =
    "absolute bg-[linear-gradient(90deg,transparent,rgba(216,180,106,0.85),transparent)]";
  const vedge =
    "absolute bg-[linear-gradient(180deg,transparent,rgba(216,180,106,0.85),transparent)]";
  return (
    <div className="pointer-events-none fixed inset-0 z-30" aria-hidden>
      <span
        className={`${edge} left-10 right-10 top-[10px] h-px`}
        style={{ animation: "borderShimmer 5s ease-in-out infinite" }}
      />
      <span
        className={`${edge} bottom-[10px] left-10 right-10 h-px`}
        style={{ animation: "borderShimmer 5s ease-in-out 1s infinite" }}
      />
      <span
        className={`${vedge} bottom-10 left-[10px] top-10 w-px`}
        style={{ animation: "borderShimmer 5s ease-in-out 0.5s infinite" }}
      />
      <span
        className={`${vedge} bottom-10 right-[10px] top-10 w-px`}
        style={{ animation: "borderShimmer 5s ease-in-out 1.5s infinite" }}
      />
      <FrameCorner pos="left-[4px] top-[4px]" />
      <FrameCorner flipX pos="right-[4px] top-[4px]" />
      <FrameCorner flipY pos="bottom-[4px] left-[4px]" />
      <FrameCorner flipX flipY pos="bottom-[4px] right-[4px]" />
    </div>
  );
}

/* ---------- floating background motifs + petals ---------- */
function Flower({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden>
      <g fill="none" stroke="#d8b46a" strokeWidth="0.7" opacity="0.5">
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d="M30 30 q 6 -14 0 -22 q -6 8 0 22"
            transform={`rotate(${i * 45} 30 30)`}
          />
        ))}
        <circle cx="30" cy="30" r="4" />
        <circle cx="30" cy="30" r="1.6" fill="#f4e2a6" stroke="none" />
      </g>
    </svg>
  );
}

function Paisley({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 60 80" className={className} style={style} aria-hidden>
      <g fill="none" stroke="#d8b46a" strokeWidth="0.7" opacity="0.45">
        <path d="M30 74 C 8 60, 8 26, 30 10 C 50 26, 50 50, 36 56 C 26 60, 20 50, 28 44" />
        <path d="M30 64 C 16 54, 16 30, 30 18" />
        <circle cx="30" cy="34" r="3" />
        <circle cx="30" cy="34" r="1" fill="#f4e2a6" stroke="none" />
      </g>
    </svg>
  );
}

export function FloatingMotifs() {
  const motifs = [
    { C: Flower, top: "12%", left: "6%", size: 70, dur: 13, rot: "-12deg" },
    { C: Paisley, top: "30%", left: "86%", size: 80, dur: 17, rot: "18deg" },
    { C: Flower, top: "58%", left: "4%", size: 60, dur: 15, rot: "8deg" },
    { C: Paisley, top: "74%", left: "88%", size: 72, dur: 19, rot: "-20deg" },
    { C: Flower, top: "90%", left: "12%", size: 64, dur: 14, rot: "14deg" },
    { C: Paisley, top: "46%", left: "50%", size: 54, dur: 21, rot: "0deg" },
  ];
  const petals = Array.from({ length: 12 });
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      {motifs.map((m, i) => {
        const C = m.C;
        return (
          <div
            key={i}
            className="absolute"
            style={{
              top: m.top,
              left: m.left,
              width: m.size,
              height: m.size,
              // @ts-expect-error custom prop
              "--rot": m.rot,
              animation: `motifFloat ${m.dur}s ease-in-out ${i * 0.8}s infinite`,
              opacity: 0.6,
            }}
          >
            <C
              className="h-full w-full"
              style={{ animation: `motifSpin ${m.dur * 4}s linear infinite` }}
            />
          </div>
        );
      })}
      {petals.map((_, i) => (
        <span
          key={`p${i}`}
          className="absolute top-0 block"
          style={{
            left: `${(i * 8.3 + 3) % 100}%`,
            width: 5,
            height: 8,
            borderRadius: "50% 50% 50% 0",
            background:
              "linear-gradient(135deg, #f4e2a6, #b88a3c)",
            opacity: 0.55,
            boxShadow: "0 0 6px rgba(244,226,166,0.5)",
            animation: `petalFall ${14 + (i % 6) * 2}s linear ${i * 1.7}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
