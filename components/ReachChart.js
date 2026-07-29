"use client";

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function ReachChart({ posts }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !posts?.length) return;

    // La Graph API devuelve lo más reciente primero — invertimos para el eje de tiempo.
    const ordered = [...posts].reverse();
    const labels = ordered.map((p) =>
      new Date(p.date).toLocaleDateString("es-DO", { day: "2-digit", month: "short" })
    );
    const data = ordered.map((p) => p.reach || 0);

    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Alcance",
            data,
            backgroundColor: "#E8503C",
            borderRadius: 4,
            maxBarThickness: 34,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10.5 }, color: "#8C8C8F" } },
          y: { grid: { color: "#F0F0F1" }, ticks: { font: { size: 10.5 }, color: "#8C8C8F" } },
        },
      },
    });

    return () => chartRef.current?.destroy();
  }, [posts]);

  return <canvas ref={canvasRef} />;
}
