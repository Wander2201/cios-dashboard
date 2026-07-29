"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import ReachChart from "@/components/ReachChart";

export default function DashboardPage() {
  const [state, setState] = useState({ status: "loading", data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/instagram/insights")
      .then(async (res) => {
        const body = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setState({ status: "error", data: null, error: body.error || "Error desconocido" });
        } else {
          setState({ status: "ready", data: body, error: null });
        }
      })
      .catch((err) => {
        if (!cancelled) setState({ status: "error", data: null, error: err.message });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <div className="topbar">
          <div>
            <h1>Dashboard Inteligente</h1>
            <div className="sub">Resumen de rendimiento de tu cuenta conectada</div>
          </div>
          <div className="topbar-actions">
            {state.status === "ready" && (
              <span className="badge-live">
                <span className="pulse" /> @{state.data.account.username} · datos en vivo
              </span>
            )}
          </div>
        </div>

        <div className="content">
          {state.status === "loading" && (
            <div className="state-box">
              <div className="spinner" />
              <h2>Consultando Instagram Graph API…</h2>
              <p>Trayendo seguidores, alcance y publicaciones recientes de la cuenta conectada.</p>
            </div>
          )}

          {state.status === "error" && (
            <div className="state-box">
              <h2>No se pudo cargar el dashboard</h2>
              <p>{state.error}</p>
              <p style={{ marginTop: 10 }}>
                Revisa que <code>IG_ACCESS_TOKEN</code> e <code>IG_USER_ID</code> estén configurados en{" "}
                <code>.env.local</code> (ver README.md).
              </p>
            </div>
          )}

          {state.status === "ready" && <DashboardBody data={state.data} />}
        </div>
      </div>
    </div>
  );
}

function DashboardBody({ data }) {
  const { account, kpis, posts } = data;

  return (
    <>
      <div className="kpi-row">
        <div className="kpi-card">
          <div className="kpi-label">Seguidores</div>
          <div className="kpi-num">{formatNumber(account.followers)}</div>
          <div className="kpi-sub">cuenta @{account.username}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Alcance total</div>
          <div className="kpi-num">{formatNumber(kpis.totalReach)}</div>
          <div className="kpi-sub">últimas {kpis.postsAnalyzed} publicaciones</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Tasa de engagement prom.</div>
          <div className="kpi-num">
            {kpis.avgEngagementRate !== null ? `${kpis.avgEngagementRate}%` : "—"}
          </div>
          <div className="kpi-sub">likes + comentarios + guardados + shares / alcance</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Publicaciones analizadas</div>
          <div className="kpi-num">{kpis.postsAnalyzed}</div>
          <div className="kpi-sub">período disponible</div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-head">
          <h2>Alcance por publicación</h2>
          <div className="meta">{kpis.postsAnalyzed} publicaciones más recientes</div>
        </div>
        <div className="chart-wrap">
          <ReachChart posts={posts} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="section-card">
          <div className="section-head">
            <h2>Insights de IA</h2>
          </div>
          <div className="soon-box">
            Próximamente en Bloque 2 (Q4 2026) — la IA Estratégica analizará estos datos
            automáticamente para explicar qué funcionó y por qué.
          </div>
        </div>
        <div className="section-card">
          <div className="section-head">
            <h2>Recomendaciones</h2>
          </div>
          <div className="soon-box">
            Próximamente en Bloque 2 (Q4 2026), junto con la IA Estratégica.
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-head">
          <h2>Publicaciones recientes</h2>
          <div className="meta">Datos reales de Instagram Graph API</div>
        </div>
        <table className="posts">
          <thead>
            <tr>
              <th></th>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Alcance</th>
              <th>Engagement</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="thumb" src={p.thumbnailUrl || ""} alt="" />
                </td>
                <td>{new Date(p.date).toLocaleDateString("es-DO", { day: "2-digit", month: "short", year: "numeric" })}</td>
                <td>
                  <span className="post-type">{p.type}</span>
                </td>
                <td>{formatNumber(p.reach)}</td>
                <td>{p.engagementRate !== null ? `${p.engagementRate}%` : "—"}</td>
                <td>
                  <a className="table-link" href={p.permalink} target="_blank" rel="noreferrer">
                    Ver en Instagram
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function formatNumber(n) {
  if (n === null || n === undefined) return "—";
  return new Intl.NumberFormat("es-DO").format(n);
}
