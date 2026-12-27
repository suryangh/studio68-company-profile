import React from "react";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectArtworkProps {
  project: ProjectCaseStudy;
  variant?: "wide" | "card" | "square";
}

export function ProjectArtwork({ project, variant = "card" }: ProjectArtworkProps) {
  const { bg, fg, accent, pattern } = project.visualPalette;
  const viewBox = variant === "wide" ? "0 0 1280 360" : variant === "square" ? "0 0 500 500" : "0 0 800 520";
  const w = variant === "wide" ? 1280 : variant === "square" ? 500 : 800;
  const h = variant === "wide" ? 360 : variant === "square" ? 500 : 520;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ backgroundColor: bg }}
      role="img"
      aria-label={`Technical visual schematic for ${project.title}`}
    >
      <svg
        viewBox={viewBox}
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width={w} height={h} fill={bg} />

        {/* Architectural Hairlines */}
        <line x1="0" y1={h * 0.5} x2={w} y2={h * 0.5} stroke={fg} strokeOpacity="0.14" strokeWidth="1" />
        <line x1={w * 0.33} y1="0" x2={w * 0.33} y2={h} stroke={fg} strokeOpacity="0.14" strokeWidth="1" />
        <line x1={w * 0.66} y1="0" x2={w * 0.66} y2={h} stroke={fg} strokeOpacity="0.14" strokeWidth="1" />

        {pattern === "pipeline" && (
          <g>
            {[0.18, 0.42, 0.66, 0.84].map((x, idx) => (
              <g key={idx}>
                <rect
                  x={w * x - 48}
                  y={h * 0.5 - 38}
                  width="96"
                  height="76"
                  fill={idx === 2 ? accent : "none"}
                  stroke={idx === 2 ? accent : fg}
                  strokeWidth="1.5"
                />
                <text
                  x={w * x}
                  y={h * 0.5 + 5}
                  textAnchor="middle"
                  fill={idx === 2 ? "#252424" : fg}
                  fontFamily="var(--font-mono), monospace"
                  fontSize="13"
                >
                  {["BUILD", "SCAN", "SIGN", "SERVE"][idx]}
                </text>
              </g>
            ))}
            <line x1={w * 0.18 + 48} y1={h * 0.5} x2={w * 0.42 - 48} y2={h * 0.5} stroke={accent} strokeWidth="2" />
            <line x1={w * 0.42 + 48} y1={h * 0.5} x2={w * 0.66 - 48} y2={h * 0.5} stroke={accent} strokeWidth="2" />
            <line x1={w * 0.66 + 48} y1={h * 0.5} x2={w * 0.84 - 48} y2={h * 0.5} stroke={accent} strokeWidth="2" />
          </g>
        )}

        {pattern === "grid" && (
          <g>
            <rect x={w * 0.12} y={h * 0.16} width={w * 0.24} height={h * 0.68} fill={accent} />
            <circle cx={w * 0.24} cy={h * 0.5} r={Math.min(w, h) * 0.16} fill="#252424" />
            <rect x={w * 0.42} y={h * 0.16} width={w * 0.46} height={h * 0.3} fill="none" stroke={fg} strokeWidth="1.5" />
            <rect x={w * 0.42} y={h * 0.54} width={w * 0.22} height={h * 0.3} fill="none" stroke={fg} strokeWidth="1.5" />
            <rect x={w * 0.66} y={h * 0.54} width={w * 0.22} height={h * 0.3} fill={fg} />
          </g>
        )}

        {pattern === "waveform" && (
          <g>
            <polyline
              fill="none"
              stroke={accent}
              strokeWidth="2.5"
              points={`0,${h * 0.62} ${w * 0.14},${h * 0.62} ${w * 0.2},${h * 0.32} ${w * 0.28},${h * 0.72} ${w * 0.38},${h * 0.48} ${w * 0.52},${h * 0.48} ${w * 0.6},${h * 0.22} ${w * 0.68},${h * 0.75} ${w * 0.78},${h * 0.46} ${w},${h * 0.46}`}
            />
            <circle cx={w * 0.6} cy={h * 0.22} r="9" fill={accent} />
            <circle cx={w * 0.2} cy={h * 0.32} r="6" fill={fg} />
          </g>
        )}

        {pattern === "radar" && (
          <g>
            {[0.14, 0.24, 0.34].map((r, i) => (
              <circle
                key={i}
                cx={w * 0.5}
                cy={h * 0.5}
                r={Math.min(w, h) * r}
                fill="none"
                stroke={i === 0 ? accent : fg}
                strokeOpacity={i === 0 ? "0.9" : "0.35"}
                strokeWidth="1.5"
              />
            ))}
            <line x1={w * 0.5} y1={h * 0.5} x2={w * 0.68} y2={h * 0.26} stroke={accent} strokeWidth="2" />
          </g>
        )}

        {pattern === "strata" && (
          <g>
            {[0.2, 0.35, 0.5, 0.65, 0.8].map((y, i) => (
              <rect
                key={i}
                x={w * (0.1 + i * 0.04)}
                y={h * y - 12}
                width={w * (0.72 - i * 0.08)}
                height="24"
                fill={i === 2 ? accent : "none"}
                stroke={i === 2 ? accent : fg}
                strokeWidth="1.5"
              />
            ))}
          </g>
        )}

        {pattern === "matrix" && (
          <g>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => {
                const active = (row + col) % 3 === 0;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={w * 0.16 + col * (w * 0.14)}
                    y={h * 0.16 + row * (h * 0.18)}
                    width={w * 0.1}
                    height={h * 0.12}
                    fill={active ? accent : "none"}
                    stroke={fg}
                    strokeOpacity={active ? "1" : "0.35"}
                    strokeWidth="1.5"
                  />
                );
              })
            )}
          </g>
        )}

        <text
          x="28"
          y={h - 24}
          fill={fg}
          fillOpacity="0.72"
          fontFamily="var(--font-mono), monospace"
          fontSize="12"
          letterSpacing="1.5"
        >
          {project.category} / {project.year}
        </text>
      </svg>
    </div>
  );
}
