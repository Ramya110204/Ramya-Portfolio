"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

/**
 * Renders a full-screen undulating wireframe mesh wave behind the page,
 * extending past all viewport edges across every screen size.
 */
export function MeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const isDark = resolvedTheme === "dark";

      ctx.clearRect(0, 0, width, height);

      const lineColor = isDark ? "rgba(96, 165, 250, 0.14)" : "rgba(37, 99, 235, 0.13)";
      const dotColor = isDark ? "rgba(147, 197, 253, 0.28)" : "rgba(15, 37, 87, 0.2)";

      const cols = Math.max(16, Math.min(38, Math.ceil(width / 52)));
      const rows = Math.max(14, Math.min(26, Math.ceil(height / 46)));
      const ampX = Math.min(22, width * 0.02);
      const ampY = Math.min(34, height * 0.042);

      const points: { x: number; y: number }[][] = [];

      for (let r = 0; r <= rows; r++) {
        const v = r / rows;
        const rowPts: { x: number; y: number }[] = [];
        // Gentle depth compression near top and expansion near bottom while overscanning edges
        const curvedV = v * (0.76 + 0.24 * v);
        const baseY = (-0.16 + curvedV * 1.32) * height;
        const spread = 0.88 + v * 0.34;

        for (let c = 0; c <= cols; c++) {
          const u = c / cols;
          const centeredU = (u - 0.5) * 1.44;

          const waveY =
            Math.sin(u * 6.2 + time) * ampY * 0.55 +
            Math.cos(v * 5.0 + time * 0.85) * ampY * 0.45 +
            Math.sin((u + v) * 4.5 - time * 0.65) * ampY * 0.3;

          const waveX =
            Math.cos(u * 4.8 - time * 0.7) * ampX * 0.55 +
            Math.sin(v * 4.2 + time * 0.6) * ampX * 0.45;

          const x = width * 0.5 + centeredU * width * spread + waveX;
          const y = baseY + waveY;
          rowPts.push({ x, y });
        }
        points.push(rowPts);
      }

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const p = points[r][c];
          if (c < cols) {
            const right = points[r][c + 1];
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(right.x, right.y);
          }
          if (r < rows) {
            const down = points[r + 1][c];
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(down.x, down.y);
          }
          if (r < rows && c < cols) {
            const diag = points[r + 1][c + 1];
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(diag.x, diag.y);
          }
        }
      }
      ctx.stroke();

      ctx.fillStyle = dotColor;
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const p = points[r][c];
          ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
        }
      }

      if (!reduceMotion) {
        time += 0.012;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [resolvedTheme]);

  return <canvas ref={canvasRef} className="mesh-canvas" aria-hidden="true" />;
}
