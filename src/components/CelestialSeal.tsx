import React from "react";

export type CelestialSealVariant = "hero" | "divider" | "crest" | "fractured";

interface CelestialSealProps {
  variant?: CelestialSealVariant;
  className?: string;
}

const CARDINAL_ANGLES = [0, 90, 180, 270];
const OCTAGON_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const TICK_ANGLES = Array.from({ length: 36 }, (_, idx) => idx * 10);

function SealGeometry({ detailed }: { detailed: boolean }) {
  return (
    <>
      {/* Outer calibrated astrolabe perimeter */}
      <circle
        cx="200"
        cy="200"
        r="186"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.68"
      />
      <circle
        cx="200"
        cy="200"
        r="176"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeOpacity="0.34"
        strokeDasharray="3 7"
      />

      {/* Fine degree ticks along the outer astrolabe band */}
      {detailed &&
        TICK_ANGLES.map((deg) => {
          const isMajor = deg % 30 === 0;
          return (
            <line
              key={deg}
              x1="200"
              y1={isMajor ? "14" : "18"}
              x2="200"
              y2="24"
              stroke="currentColor"
              strokeWidth={isMajor ? "1.1" : "0.65"}
              strokeOpacity={isMajor ? "0.8" : "0.35"}
              transform={`rotate(${deg} 200 200)`}
            />
          );
        })}

      {/* Middle orbital ring & ecliptic square frame */}
      <circle
        cx="200"
        cy="200"
        r="150"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.72"
      />
      <circle
        cx="200"
        cy="200"
        r="134"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeOpacity="0.4"
      />

      {detailed && (
        <>
          <rect
            x="94"
            y="94"
            width="212"
            height="212"
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.32"
          />
          <rect
            x="94"
            y="94"
            width="212"
            height="212"
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.32"
            transform="rotate(45 200 200)"
          />
        </>
      )}

      {/* Inner sanctuary ring leaving central negative space clear */}
      <circle
        cx="200"
        cy="200"
        r="110"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.58"
      />

      {/* Cardinal compass needles & diamond anchors */}
      {CARDINAL_ANGLES.map((deg) => (
        <g key={`cardinal-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 4 L205 18 L200 28 L195 18 Z"
            fill="currentColor"
            fillOpacity="0.82"
          />
          <line
            x1="200"
            y1="28"
            x2="200"
            y2="90"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.45"
          />
          <circle
            cx="200"
            cy="150"
            r="2.4"
            fill="#070A14"
            stroke="currentColor"
            strokeWidth="0.9"
          />
        </g>
      ))}

      {/* Diagonal eight-point secondary star vertices */}
      {OCTAGON_ANGLES.filter((deg) => deg % 90 !== 0).map((deg) => (
        <g key={`diag-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <line
            x1="200"
            y1="42"
            x2="200"
            y2="90"
            stroke="currentColor"
            strokeWidth="0.65"
            strokeOpacity="0.38"
          />
          <path
            d="M200 42 L203 50 L200 56 L197 50 Z"
            fill="currentColor"
            fillOpacity="0.6"
          />
        </g>
      ))}

      {/* Upper & lower lunar crescent arcs */}
      <path
        d="M158 58 A54 54 0 0 0 242 58"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.62"
      />
      <path
        d="M158 342 A54 54 0 0 1 242 342"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.62"
      />
    </>
  );
}

export function CelestialSeal({
  variant = "hero",
  className = "",
}: CelestialSealProps) {
  if (variant === "divider") {
    return (
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className={`text-gold gold-bloom-soft ${className}`}
      >
        <SealGeometry detailed={false} />
        <path
          d="M200 132 L212 188 L268 200 L212 212 L200 268 L188 212 L132 200 L188 188 Z"
          stroke="currentColor"
          strokeWidth="1.05"
          strokeOpacity="0.82"
          fill="currentColor"
          fillOpacity="0.08"
        />
        <circle cx="200" cy="200" r="6" fill="currentColor" fillOpacity="0.85" />
      </svg>
    );
  }

  if (variant === "crest") {
    return (
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className={`text-gold ${className}`}
      >
        <circle
          cx="200"
          cy="200"
          r="178"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.72"
        />
        <circle
          cx="200"
          cy="200"
          r="134"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.45"
        />
        <path
          d="M200 42 L222 178 L358 200 L222 222 L200 358 L178 222 L42 200 L178 178 Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.88"
          fill="currentColor"
          fillOpacity="0.1"
        />
        <circle cx="200" cy="200" r="14" fill="currentColor" fillOpacity="0.85" />
      </svg>
    );
  }

  if (variant === "fractured") {
    return (
      <svg
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
        className={`text-gold gold-bloom ${className}`}
      >
        <defs>
          <clipPath id="seal-upper-shard">
            <polygon points="0,0 400,0 400,320 75,0" />
            <polygon points="0,0 400,320 0,70" />
          </clipPath>
          <clipPath id="seal-lower-shard">
            <polygon points="0,78 400,328 400,400 0,400" />
          </clipPath>
        </defs>

        {/* Upper celestial hemisphere still warm gold */}
        <g clipPath="url(#seal-upper-shard)" transform="translate(8 -7)">
          <SealGeometry detailed />
          <path
            d="M200 124 L214 186 L276 200 L214 214 L200 276 L186 214 L124 200 L186 186 Z"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
        </g>

        {/* Lower severed hemisphere faded and offset downward */}
        <g
          clipPath="url(#seal-lower-shard)"
          transform="translate(-8 9)"
          className="text-gold-dim"
        >
          <SealGeometry detailed />
          <path
            d="M200 124 L214 186 L276 200 L214 214 L200 276 L186 214 L124 200 L186 186 Z"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.55"
          />
        </g>

        {/* Diagonal fracture meridian & falling gold starlight needles */}
        <line
          x1="28"
          y1="88"
          x2="372"
          y2="312"
          stroke="#F5EFE0"
          strokeWidth="0.9"
          strokeOpacity="0.48"
          strokeDasharray="6 6"
        />
        <line
          x1="156"
          y1="156"
          x2="132"
          y2="296"
          stroke="#F2C14E"
          strokeWidth="0.95"
          strokeOpacity="0.65"
        />
        <line
          x1="214"
          y1="184"
          x2="188"
          y2="344"
          stroke="#F2C14E"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
        <line
          x1="258"
          y1="218"
          x2="242"
          y2="318"
          stroke="#7B5CD6"
          strokeWidth="0.9"
          strokeOpacity="0.55"
        />
        <circle cx="132" cy="296" r="2.2" fill="#F2C14E" fillOpacity="0.9" />
        <circle cx="188" cy="344" r="1.8" fill="#F5EFE0" fillOpacity="0.8" />
        <circle cx="242" cy="318" r="2" fill="#7B5CD6" fillOpacity="0.85" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={`astrolabe-spin text-gold gold-bloom ${className}`}
    >
      <SealGeometry detailed />
      {/* Subtle innermost 4-point markers along r=110 leaving core open for hero typography */}
      {CARDINAL_ANGLES.map((deg) => (
        <path
          key={`inner-tip-${deg}`}
          d="M200 84 L203.5 94 L200 102 L196.5 94 Z"
          fill="currentColor"
          fillOpacity="0.72"
          transform={`rotate(${deg} 200 200)`}
        />
      ))}
    </svg>
  );
}
