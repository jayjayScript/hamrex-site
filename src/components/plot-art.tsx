type PlotArtProps = {
  seed: string;
  className?: string;
  tone?: "light" | "dark";
};

const hash = (value: string) => {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h << 5) - h + value.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
};

export function PlotArt({ seed, className = "", tone = "light" }: PlotArtProps) {
  const n = hash(seed);
  const variant = n % 3;
  const shift = n % 7;

  const bg = tone === "dark" ? "#0f3a29" : "#f1ead9";
  const line = tone === "dark" ? "rgba(251,248,241,0.2)" : "rgba(15,58,41,0.3)";
  const faint = tone === "dark" ? "rgba(251,248,241,0.1)" : "rgba(15,58,41,0.14)";
  const fill = tone === "dark" ? "rgba(207,159,69,0.3)" : "rgba(27,107,74,0.18)";
  const accent = tone === "dark" ? "#cf9f45" : "#b9603a";

  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="260" fill={bg} />

      <g stroke={faint} strokeWidth="1">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 50 + shift * 4} y1="0" x2={i * 50 + shift * 4} y2="260" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 52} x2="400" y2={i * 52} />
        ))}
      </g>

      {variant === 0 && (
        <g fill="none" stroke={line} strokeWidth="1.5">
          <path d="M40 40 H180 V130 H40 Z" />
          <path d="M180 40 H330 V95 H180 Z" />
          <path d="M40 130 H130 V220 H40 Z" />
          <path d="M130 130 H240 V220 H130 Z" />
          <path d="M240 95 H330 V220 H240 Z" />
          <path d="M330 95 V220 H380" />
        </g>
      )}

      {variant === 1 && (
        <g fill="none" stroke={line} strokeWidth="1.5">
          <path d="M30 200 L120 60 L250 90 L360 200 Z" />
          <path d="M120 60 L180 200 L360 200" />
          <path d="M180 200 L250 90" />
          <path d="M30 120 H120" />
        </g>
      )}

      {variant === 2 && (
        <g fill="none" stroke={line} strokeWidth="1.5">
          <path d="M60 30 H340 V230 H60 Z" strokeDasharray="6 6" />
          <path d="M60 100 H340" />
          <path d="M60 165 H340" />
          <path d="M160 30 V230" />
          <path d="M255 30 V230" />
        </g>
      )}

      <path
        d={variant === 1 ? "M120 60 L250 90 L180 200 Z" : "M180 40 H330 V95 H180 Z"}
        fill={fill}
        stroke={accent}
        strokeWidth="1.5"
      />

      <g fill={accent}>
        <circle cx="180" cy="40" r="3.2" />
        <circle cx="330" cy="40" r="3.2" />
        <circle cx="330" cy="95" r="3.2" />
        {variant === 1 && (
          <>
            <circle cx="250" cy="90" r="3.2" />
            <circle cx="180" cy="200" r="3.2" />
          </>
        )}
      </g>

      <g stroke={accent} strokeWidth="1">
        <line x1="180" y1="28" x2="180" y2="52" />
        <line x1="168" y1="40" x2="192" y2="40" />
      </g>
    </svg>
  );
}
