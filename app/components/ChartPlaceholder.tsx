"use client";

import { useEffect, useRef } from "react";

export type ChartData = {
  label: string;
  value: number;
  color: string;
};

interface ChartPlaceholderProps {
  title: string;
  data?: ChartData[];
  type?: 'bar'; // Pour l'instant on se concentre sur les barres pour ces données
}

export default function ChartPlaceholder({ title, data = [] }: ChartPlaceholderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    const canvas = canvasRef.current;
    canvas.width = canvas.offsetWidth;
    canvas.height = 220;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (data && data.length > 0) {
      drawBarChart(ctx, canvas.width, canvas.height, data);
    } else {
      // Message si pas de données
      ctx.fillStyle = "#999";
      ctx.font = "14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Chargement...", canvas.width / 2, canvas.height / 2);
    }
  }, [title, data]);

  const drawBarChart = (ctx: CanvasRenderingContext2D, width: number, height: number, data: ChartData[]) => {
    const barWidth = width / (data.length * 2);
    const maxValue = Math.max(...data.map((d) => d.value)) || 1;
    const padding = 30;
    const graphHeight = height - 2 * padding;

    // Axes
    ctx.strokeStyle = "#ddd";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Barres
    data.forEach((item, index) => {
      // Centrer les barres
      const totalWidth = data.length * barWidth * 2;
      const startX = (width - totalWidth) / 2;
      const x = startX + index * (barWidth * 2) + barWidth / 2;
      const barHeight = (item.value / maxValue) * graphHeight;
      const y = height - padding - barHeight;

      ctx.fillStyle = item.color;
      ctx.fillRect(x, y, barWidth, barHeight);

      // Label
      ctx.fillStyle = "#666";
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(item.label, x + barWidth / 2, height - 10);
      ctx.fillText(item.value.toString(), x + barWidth / 2, y - 5);
    });
  };

  return (
    <div className="card-large">
      <div className="section-title">{title}</div>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: 220, display: "block" }}
      />
    </div>
  );
}
