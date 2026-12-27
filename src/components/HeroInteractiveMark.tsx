"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

/**
 * Interactive geometric canvas mark (lightweight 2D spatial sculpture reacting
 * to pointer tilt, inspired by OddCommon's 3D ODC hero canvas without WebGL bloat).
 */
export function HeroInteractiveMark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (!reduced) {
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;
        t += 0.015;
      }

      const cx = w * 0.5;
      const cy = h * 0.5;
      const unit = Math.min(w * 0.21, h * 0.44);
      const depthX = curX * 16;
      const depthY = curY * 12;

      const ink = theme === "dark" ? "#f4f4f4" : "#252424";
      const wire = theme === "dark" ? "rgba(244,244,244,0.16)" : "rgba(37,36,36,0.14)";
      const yellow = "#ffea28";

      // Subtle architectural crosshairs
      ctx.strokeStyle = wire;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, h);
      ctx.stroke();

      // Three extruded geometric blocks: O (Studio) - 6 (D-right) - 8 (D-left)
      const shapes = [
        { ox: -unit * 1.12, type: "circle", fill: yellow },
        { ox: 0, type: "d-right", fill: ink },
        { ox: unit * 1.12, type: "d-left", fill: yellow },
      ] as const;

      shapes.forEach((s, idx) => {
        const floatY = reduced ? 0 : Math.sin(t + idx * 1.1) * 5;
        const sx = cx + s.ox;
        const sy = cy + floatY;
        const r = unit * 0.48;

        // Extruded depth layers
        for (let layer = 5; layer >= 1; layer--) {
          const lx = sx - depthX * (layer / 5);
          const ly = sy - depthY * (layer / 5);
          ctx.fillStyle = theme === "dark" ? "rgba(255,234,40,0.08)" : "rgba(37,36,36,0.08)";
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1;
          drawShape(ctx, s.type, lx, ly, r);
          ctx.fill();
          ctx.stroke();
        }

        // Front solid geometric face
        ctx.fillStyle = s.fill;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        drawShape(ctx, s.type, sx + depthX * 0.3, sy + depthY * 0.3, r);
        ctx.fill();
        ctx.stroke();

        // Inner label
        ctx.fillStyle = s.fill === yellow ? "#252424" : theme === "dark" ? "#252424" : "#f4f4f4";
        ctx.font = `500 ${Math.max(14, Math.round(r * 0.65))}px "IBM Plex Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(["S", "6", "8"][idx], sx + depthX * 0.3, sy + depthY * 0.3 + 1);
      });

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    draw();

    return () => {
      window.removeEventListener("mousemove", onMove);
      ro.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-label="Interactive geometric Studio 68 emblem"
      />
      <span
        className="font-tech absolute left-4 bottom-3 text-[11px] uppercase tracking-wider pointer-events-none"
        style={{ color: "var(--mid-color)" }}
      >
        INTERACTIVE MARK / MOVE CURSOR
      </span>
    </div>
  );
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  type: "circle" | "d-right" | "d-left",
  x: number,
  y: number,
  r: number
) {
  ctx.beginPath();
  if (type === "circle") {
    ctx.arc(x, y, r, 0, Math.PI * 2);
  } else if (type === "d-right") {
    ctx.moveTo(x - r, y - r);
    ctx.lineTo(x, y - r);
    ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(x - r, y + r);
    ctx.closePath();
  } else {
    ctx.moveTo(x + r, y - r);
    ctx.lineTo(x, y - r);
    ctx.arc(x, y, r, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(x + r, y + r);
    ctx.closePath();
  }
}
