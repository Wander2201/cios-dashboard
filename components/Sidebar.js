"use client";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand">
        <div className="brand-badge">CI</div>
        <div>
          <div className="brand-name">Creator Intelligence OS</div>
          <div className="brand-sub">AI Business OS</div>
        </div>
      </div>

      <div className="nav-group">
        <div className="nav-group-label">Bloque 1 · Activo</div>
        <div className="nav-item active">
          <span className="dot" /> Dashboard Inteligente
        </div>
      </div>

      <div className="nav-group">
        <div className="nav-group-label">Bloque 2 · Q4 2026</div>
        <div className="nav-item locked">
          <span className="dot" /> Competidores <span className="lock-icon">🔒</span>
        </div>
        <div className="nav-item locked">
          <span className="dot" /> IA Estratégica <span className="lock-icon">🔒</span>
        </div>
      </div>

      <div className="nav-group">
        <div className="nav-group-label">Bloque 3 · Q1 2027</div>
        <div className="nav-item locked">
          <span className="dot" /> CRM Comercial <span className="lock-icon">🔒</span>
        </div>
        <div className="nav-item locked">
          <span className="dot" /> Radar de Marcas <span className="lock-icon">🔒</span>
        </div>
        <div className="nav-item locked">
          <span className="dot" /> Client Portal <span className="lock-icon">🔒</span>
        </div>
        <div className="nav-item locked">
          <span className="dot" /> Reportes <span className="lock-icon">🔒</span>
        </div>
      </div>

      <div className="nav-group">
        <div className="nav-group-label">Fase 2 · Q2-Q3 2027</div>
        <div className="nav-item locked">
          <span className="dot" /> Finanzas <span className="lock-icon">🔒</span>
        </div>
      </div>

      <div className="sidebar-footer">
        Fase 1 · Módulo Instagram
        <br />
        Datos en vivo vía Instagram Graph API
      </div>
    </div>
  );
}
