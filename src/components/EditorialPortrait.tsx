import React from "react";
import type { TeamMember } from "@/data/team";

interface EditorialPortraitProps {
  member: TeamMember;
  compact?: boolean;
}

/**
 * High-contrast B&W Swiss-editorial monogram portrait placeholder (R-23 compliant:
 * honest typographic/geometric studio portrait instead of fabricated human faces).
 */
export function EditorialPortrait({ member, compact = false }: EditorialPortraitProps) {
  const { base, accent, gridLines, motif } = member.portraitTone;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ backgroundColor: base }}
      role="img"
      aria-label={`Monochrome editorial portrait emblem for ${member.name}`}
    >
      <svg
        viewBox="0 0 400 440"
        className="w-full h-full object-cover block"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`spot-${member.slug}`} cx="50%" cy="42%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
          </radialGradient>
        </defs>

        <rect width="400" height="440" fill={base} />
        <rect width="400" height="440" fill={`url(#spot-${member.slug})`} />

        {/* Subtle editorial studio grid */}
        {Array.from({ length: gridLines }).map((_, i) => {
          const pos = ((i + 1) * 400) / (gridLines + 1);
          return (
            <line
              key={`v-${i}`}
              x1={pos}
              y1="0"
              x2={pos}
              y2="440"
              stroke={accent}
              strokeOpacity="0.1"
              strokeWidth="1"
            />
          );
        })}

        {/* Brand-matched geometric silhouette motif */}
        {motif === "o" && (
          <g>
            <circle cx="200" cy="215" r="118" fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1.5" />
            <circle cx="200" cy="215" r="82" fill={accent} fillOpacity="0.1" />
          </g>
        )}
        {motif === "d-right" && (
          <path
            d="M 110 105 L 210 105 A 110 110 0 0 1 210 325 L 110 325 Z"
            fill={accent}
            fillOpacity="0.11"
            stroke={accent}
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
        )}
        {motif === "d-left" && (
          <path
            d="M 290 105 L 190 105 A 110 110 0 0 0 190 325 L 290 325 Z"
            fill={accent}
            fillOpacity="0.11"
            stroke={accent}
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
        )}
        {motif === "bars" && (
          <g stroke={accent} strokeOpacity="0.28" strokeWidth="1.5" fill={accent} fillOpacity="0.08">
            <rect x="92" y="112" width="62" height="216" />
            <rect x="169" y="112" width="62" height="216" />
            <rect x="246" y="112" width="62" height="216" />
          </g>
        )}
        {motif === "cross" && (
          <g>
            <line x1="80" y1="95" x2="320" y2="335" stroke={accent} strokeOpacity="0.24" strokeWidth="1.5" />
            <line x1="320" y1="95" x2="80" y2="335" stroke={accent} strokeOpacity="0.24" strokeWidth="1.5" />
            <rect x="118" y="133" width="164" height="164" fill={accent} fillOpacity="0.09" stroke={accent} strokeOpacity="0.3" />
          </g>
        )}

        {/* Initials Monograph */}
        <text
          x="200"
          y="234"
          textAnchor="middle"
          fill="#f4f4f4"
          fontFamily="var(--font-sans), sans-serif"
          fontSize={compact ? "86" : "98"}
          fontWeight="500"
          letterSpacing="-4"
        >
          {member.initials}
        </text>

        {/* Member Studio ID / NIM stamp */}
        <text
          x="200"
          y="398"
          textAnchor="middle"
          fill="#d0d0d0"
          fontFamily="var(--font-mono), monospace"
          fontSize="13"
          letterSpacing="2"
        >
          ID {member.nim}
        </text>
      </svg>
    </div>
  );
}
