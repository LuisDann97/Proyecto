/* ==========================================================================
   GobernanzA Inteligente — Generador de Reporte Completo en PDF (Formato IPN/ESCOM)
   Incluye los 19 puntos oficiales del Proyecto Final + Gráficas SVG + Logos IPN/ESCOM
   ========================================================================== */

(function () {
  "use strict";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Resuelve la ruta de los logos oficiales IPN y ESCOM (funciona en local y en GitHub Pages) */
  function assetUrl(relPath) {
    try {
      return new URL(relPath, window.location.href).href;
    } catch (e) {
      return relPath;
    }
  }

  /* Logo Oficial IPN (assets/logo-ipn.png) con respaldo visual limpio */
  function ipnLogoHtml(heightPx) {
    const h = heightPx || 82;
    const src = esc(assetUrl("assets/logo-ipn.png"));
    return `<img src="${src}" alt="Logo IPN" style="height:${h}px; width:auto; object-fit:contain; display:block;" />`;
  }

  /* Logo Oficial ESCOM (assets/logo-escom.png) con respaldo visual limpio */
  function escomLogoHtml(heightPx) {
    const h = heightPx || 74;
    const src = esc(assetUrl("assets/logo-escom.png"));
    return `<img src="${src}" alt="Logo ESCOM" style="height:${h}px; width:auto; object-fit:contain; display:block;" />`;
  }

  /* Encabezado institucional uniforme con ambos logos oficiales IPN y ESCOM */
  function instHeaderHtml(leftText, rightText) {
    return `
      <div class="inst-header">
        <div style="display:flex; align-items:center; gap:8px;">
          ${ipnLogoHtml(24)}
          <span>${leftText}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span>${rightText}</span>
          ${escomLogoHtml(22)}
        </div>
      </div>
    `;
  }
  function giLogoSvg() {
    return `
      <svg width="56" height="56" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="GobernanzA Inteligente">
        <defs>
          <linearGradient id="pdfIpn" x1="6" y1="6" x2="36" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#9E2A5E" /><stop offset="100%" stop-color="#6C1D45" />
          </linearGradient>
          <linearGradient id="pdfEscom" x1="30" y1="10" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0077B6" /><stop offset="100%" stop-color="#00B4D8" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="29" stroke="#6C1D45" stroke-opacity="0.35" stroke-width="1.4" stroke-dasharray="5 3.5" />
        <path d="M32 5.5L11 15.2V32.4C11 44.3 19.8 53.6 32 58V5.5Z" fill="url(#pdfIpn)" />
        <path d="M32 5.5L53 15.2V32.4C53 44.3 44.2 53.6 32 58V5.5Z" fill="url(#pdfEscom)" />
        <path d="M35.2 22.8C33.5 21.3 31.3 20.6 28.9 20.9C23.7 21.6 20 26.2 20.3 31.8C20.6 37.5 25.1 41.9 30.9 41.9C36.4 41.9 40.7 37.9 41.2 32.8H32.5" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M32 16.4L43.6 38.6" stroke="#7DD3FC" stroke-width="2.3" stroke-linecap="round" />
        <circle cx="32" cy="16.4" r="3" fill="#FFFFFF" stroke="#6C1D45" stroke-width="1" />
        <circle cx="32" cy="32.8" r="2.5" fill="#7DD3FC" />
        <circle cx="43.6" cy="38.6" r="2.4" fill="#FBCFE8" />
      </svg>
    `;
  }

  function buildRiskBarChartSvg(activos) {
    const sorted = [...activos].sort((a, b) => b.riesgoCalc.total - a.riesgoCalc.total);
    const barH = 18;
    const gap = 6;
    const h = sorted.length * (barH + gap) + 20;
    const rows = sorted.map((a, i) => {
      const y = 10 + i * (barH + gap);
      const w = Math.max(12, Math.round((a.riesgoCalc.total / 416) * 410));
      const fill = a.riesgoCalc.nivel === "Crítico" ? "#dc2626"
        : a.riesgoCalc.nivel === "Alto" ? "#ea580c"
        : a.riesgoCalc.nivel === "Medio" ? "#ca8a04" : "#059669";
      return `
        <text x="0" y="${y + 13}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#1e293b">${esc(a.id)}</text>
        <rect x="88" y="${y + 2}" width="410" height="13" rx="6" fill="#f1f5f9" />
        <rect x="88" y="${y + 2}" width="${w}" height="13" rx="6" fill="${fill}" />
        <text x="506" y="${y + 13}" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="${fill}">${a.riesgoCalc.total} pts (${esc(a.riesgoCalc.nivel)})</text>
      `;
    }).join("");
    return `<svg viewBox="0 0 640 ${h}" style="width:100%; height:auto;">${rows}</svg>`;
  }

  function buildHeatmap5x5Html(activos) {
    const gradeMatrix = {
      "5-1": "IV", "5-2": "IV", "5-3": "V",  "5-4": "V",  "5-5": "V",
      "4-1": "III","4-2": "IV", "4-3": "IV", "4-4": "V",  "4-5": "V",
      "3-1": "III","3-2": "III","3-3": "IV", "3-4": "IV", "3-5": "V",
      "2-1": "II", "2-2": "III","2-3": "III","2-4": "IV", "2-5": "IV",
      "1-1": "I",  "1-2": "II", "1-3": "III","1-4": "III","1-5": "IV"
    };
    let rows = "";
    for (let imp = 5; imp >= 1; imp--) {
      rows += `<tr><th style="background:#e2e8f0; color:#0f172a; font-weight:700; text-align:center;">Impacto ${imp}</th>`;
      for (let intVal = 1; intVal <= 5; intVal++) {
        const g = gradeMatrix[`${imp}-${intVal}`];
        const matching = activos.filter(a => a.ic.impactoIC === imp && a.ic.interdep === intVal);
        const cls = g === "V" ? "hm-V" : g === "IV" ? "hm-IV" : g === "III" ? "hm-III" : g === "II" ? "hm-II" : "hm-I";
        rows += `<td class="${cls}" style="text-align:center;">
          <strong>${g}</strong>
          ${matching.length ? `<div style="margin-top:3px; font-size:7.5pt; font-family:'JetBrains Mono',monospace;">${matching.map(m => m.id.replace("GI_", "")).join(", ")}</div>` : ""}
        </td>`;
      }
      rows += `</tr>`;
    }
    return `
      <table class="rpt-table rpt-table--compact">
        <thead><tr><th>Imp \\ Int</th><th>Int 1</th><th>Int 2</th><th>Int 3</th><th>Int 4</th><th>Int 5</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
  }

  function buildBiaTacticoChartSvg(procesosBIA) {
    const rows = procesosBIA.map((p, i) => {
      const y = 14 + i * 44;
      const rtoW = Math.round((p.rtoHoras / 48) * 340);
      const maoW = Math.round((p.mtpodHoras / 48) * 340);
      return `
        <text x="0" y="${y + 13}" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#0f172a">${esc(p.id)}</text>
        <text x="0" y="${y + 27}" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" fill="#64748b">MBCO &ge; ${p.mbcoPct}%</text>
        <rect x="112" y="${y + 1}" width="340" height="11" rx="5" fill="#f1f5f9" />
        <rect x="112" y="${y + 1}" width="${rtoW}" height="11" rx="5" fill="#0077B6" />
        <text x="460" y="${y + 10}" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#0077B6">RTO ${p.rtoHoras}h</text>
        <rect x="112" y="${y + 17}" width="340" height="11" rx="5" fill="#f1f5f9" />
        <rect x="112" y="${y + 17}" width="${maoW}" height="11" rx="5" fill="#6C1D45" />
        <text x="460" y="${y + 26}" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#6C1D45">MTPoD ${p.mtpodHoras}h</text>
      `;
    }).join("");
    return `<svg viewBox="0 0 560 ${procesosBIA.length * 44 + 18}" style="width:100%; height:auto;">${rows}</svg>`;
  }

  function buildBiaOpDonutSvg(bo) {
    const all = bo.categorias.flatMap(c => c.recursos);
    const total = all.length;
    const p1 = all.filter(r => r.prioridad === 1).length;
    const p2 = all.filter(r => r.prioridad === 2).length;
    const p3 = all.filter(r => r.prioridad === 3).length;
    const circ = 2 * Math.PI * 48;
    const s1 = (p1 / total) * circ;
    const s2 = (p2 / total) * circ;
    const s3 = (p3 / total) * circ;

    return `
      <div style="display:flex; align-items:center; gap:24px; justify-content:center; padding:8px 0;">
        <svg width="136" height="136" viewBox="0 0 130 130">
          <circle cx="65" cy="65" r="48" fill="none" stroke="#e2e8f0" stroke-width="16" />
          <circle cx="65" cy="65" r="48" fill="none" stroke="#dc2626" stroke-width="16" stroke-dasharray="${s1.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 65 65)" />
          <circle cx="65" cy="65" r="48" fill="none" stroke="#ca8a04" stroke-width="16" stroke-dasharray="${s2.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="-${s1.toFixed(1)}" transform="rotate(-90 65 65)" />
          <circle cx="65" cy="65" r="48" fill="none" stroke="#059669" stroke-width="16" stroke-dasharray="${s3.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="-${(s1 + s2).toFixed(1)}" transform="rotate(-90 65 65)" />
          <text x="65" y="62" text-anchor="middle" font-family="Montserrat, sans-serif" font-size="20" font-weight="600" fill="#0f172a">${total}</text>
          <text x="65" y="77" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#64748b">RECURSOS</text>
        </svg>
        <div style="font-size:9pt; line-height:1.7;">
          <div><span style="color:#dc2626; font-weight:800;">● Prioridad 1 (Indispensable MBCO):</span> <strong>${p1}</strong> (${Math.round((p1/total)*100)}%)</div>
          <div><span style="color:#ca8a04; font-weight:800;">● Prioridad 2 (Recuperable 24–48 h):</span> <strong>${p2}</strong> (${Math.round((p2/total)*100)}%)</div>
          <div><span style="color:#059669; font-weight:800;">● Prioridad 3 (Diferible):</span> <strong>${p3}</strong> (${Math.round((p3/total)*100)}%)</div>
        </div>
      </div>
    `;
  }

  function buildBcpRtoChartSvg(escenarios) {
    const shortLabels = [
      "1. Caída del Repositorio en la Nube",
      "2. Indisponibilidad de Personal Clave",
      "3. Robo, pérdida o ransomware (Laptop)",
      "4. Fuga de datos / Brecha LFPDPPP",
      "5. Sismo, apagón o caída de oficina/red"
    ];
    const rows = escenarios.map((e, i) => {
      const y = 10 + i * 28;
      const w = Math.max(18, Math.round((e.rtoHoras / 12) * 255));
      const col = e.rtoHoras <= 2 ? "#dc2626" : e.rtoHoras <= 4 ? "#ea580c" : e.rtoHoras <= 6 ? "#ca8a04" : "#0077B6";
      const lbl = shortLabels[i] || `${e.num}. ${e.escenario}`;
      return `
        <text x="0" y="${y + 13}" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700" fill="#0f172a">${esc(lbl)}</text>
        <rect x="242" y="${y + 2}" width="255" height="13" rx="6" fill="#f1f5f9" />
        <rect x="242" y="${y + 2}" width="${w}" height="13" rx="6" fill="${col}" />
        <text x="506" y="${y + 13}" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="${col}">${esc(e.rtoTexto)}</text>
      `;
    }).join("");
    return `<svg viewBox="0 0 650 ${escenarios.length * 28 + 14}" style="width:100%; height:auto;">${rows}</svg>`;
  }

  function buildReportHtml() {
    const D = window.PROJECT_DATA;
    const id = D.identidad;
    const cn = D.casoNegocio;
    const itil = D.cedulaITIL;
    const bt = D.biaTactico;
    const bo = D.biaOperacional;
    const bcp = D.bcp;

    const tocItems = [
      "1. Portada Institucional",
      "2. Índice General del Proyecto Final",
      "3. Introducción",
      "4. Objetivo (Objetivo General y Específicos del Servicio de TI)",
      "5. Descripción del Servicio (Alcance y Exclusiones)",
      "6. Misión de la Empresa",
      "7. Visión de la Empresa",
      "8. Valores Corporativos",
      "9. Metas Corporativas (COBIT 2019 — Balanced Scorecard)",
      "10. Metas de TI (COBIT 2019 — Balanced Scorecard)",
      "11. Cascada de Metas (20 Metas × 19 Objetivos COBIT 2019)",
      "12. Mapa Estratégico (COBIT 2019 / BSC — 1 Corp. + 1 TI por Dimensión)",
      "13. Caso de Negocio (Formato Oficial IPN — Secciones 1 a 11)",
      "14. Cédula de Servicio de TI Completa (ITIL V.4)",
      "15. Inventario de Activos de Información (NCh-ISO 27001:2013 — Cláusula A.8)",
      "16. Matriz de Riesgos e Infraestructuras Críticas (NCh-ISO 27001:2013)",
      "17. BIA Táctico — Análisis de Impacto al Negocio por Proceso (ISO 22301:2019)",
      "18. BIA Operacional — Recursos Críticos y RPO del Servicio (ISO 22301:2019)",
      "19. Plan de Continuidad del Negocio — BCP y Green IT (ISO 22301:2019)"
    ];

    const lanes = [
      { key: "FINANCIERA", label: "Dimensión Financiera", color: "#0077B6" },
      { key: "CLIENTE / USUARIO", label: "Dimensión del Cliente / Usuario", color: "#059669" },
      { key: "PROCESOS INTERNOS", label: "Dimensión de Procesos Internos", color: "#d97706" },
      { key: "APRENDIZAJE Y CRECIMIENTO", label: "Dimensión de Aprendizaje y Crecimiento", color: "#6C1D45" }
    ];

    return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Reporte Completo — GobernanzA Inteligente (GI-CSG-01) — IPN ESCOM</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Montserrat:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: letter portrait;
      margin: 22mm 20mm 22mm 20mm;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', sans-serif;
      color: #0f172a;
      background: #cbd5e1;
      font-size: 9pt;
      line-height: 1.56;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    h1, h2, h3, h4 {
      font-family: 'Montserrat', sans-serif;
      font-weight: 600;
      color: #0f172a;
      break-after: avoid;
      page-break-after: avoid;
    }
    p, li {
      text-align: justify;
      text-justify: inter-word;
      hyphens: auto;
      orphans: 3;
      widows: 3;
    }
    thead { display: table-header-group; }
    tr, .rpt-box, .rpt-grid-2, .rpt-grid-3 {
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .print-toolbar {
      position: sticky;
      top: 0;
      z-index: 99;
      background: linear-gradient(135deg, #6C1D45, #006699);
      color: #fff;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      box-shadow: 0 4px 16px rgba(15, 23, 42, 0.25);
    }
    .print-toolbar button {
      padding: 9px 18px;
      border-radius: 999px;
      border: none;
      font-family: 'Montserrat', sans-serif;
      font-weight: 600;
      font-size: 0.85rem;
      cursor: pointer;
    }
    .btn-save-pdf { background: #ffffff; color: #6C1D45; }
    .btn-close-pdf { background: rgba(255,255,255,0.18); color: #ffffff; }
    .report-sheet {
      max-width: 215.9mm;
      margin: 20px auto 36px;
      background: #ffffff;
      padding: 22mm 20mm;
      box-shadow: 0 14px 40px rgba(15, 23, 42, 0.18);
    }
    @media print {
      body { background: #ffffff; }
      .print-toolbar { display: none !important; }
      .report-sheet {
        margin: 0;
        padding: 0;
        box-shadow: none;
        max-width: none;
        width: 100%;
      }
    }

    /* Portada Institucional */
    .cover-page {
      min-height: 228mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: center;
      padding: 8mm 7mm;
      border: 2px solid #6C1D45;
      border-radius: 10px;
      position: relative;
      page-break-after: always;
      break-after: page;
    }
    .cover-top-logos {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 12px;
      border-bottom: 3px solid #6C1D45;
    }
    .cover-inst h1 { font-size: 16pt; color: #6C1D45; letter-spacing: 0.04em; }
    .cover-inst h2 { font-size: 12pt; color: #006699; margin-top: 4px; }
    .cover-inst p { text-align: center; font-size: 9.5pt; font-weight: 700; color: #334155; margin-top: 4px; }
    .cover-center {
      padding: 20px 14px;
    }
    .cover-title {
      font-size: 20pt;
      color: #0f172a;
      margin: 14px 0 8px;
      line-height: 1.2;
    }
    .cover-subtitle {
      font-size: 11.5pt;
      color: #006699;
      font-weight: 600;
      margin-bottom: 14px;
    }
    .cover-key-pill {
      display: inline-block;
      font-family: 'JetBrains Mono', monospace;
      font-size: 10pt;
      font-weight: 700;
      padding: 6px 16px;
      border-radius: 999px;
      background: #fdf2f8;
      color: #6C1D45;
      border: 1.5px solid #6C1D45;
    }
    .cover-meta-box {
      margin: 18px auto 0;
      max-width: 480px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #006699;
      border-radius: 8px;
      padding: 14px 18px;
      text-align: left;
      font-size: 9.5pt;
    }
    .cover-meta-box div { margin-bottom: 5px; }
    .cover-footer {
      border-top: 2px solid #006699;
      padding-top: 10px;
      font-size: 8.8pt;
      color: #475569;
    }

    /* Encabezado institucional de sección */
    .sec-break { page-break-before: always; }
    .inst-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 8px;
      margin-bottom: 14px;
      border-bottom: 2px solid #6C1D45;
      font-size: 7.8pt;
      color: #475569;
    }
    .sec-title {
      font-size: 13.5pt;
      color: #6C1D45;
      border-left: 4px solid #006699;
      padding-left: 10px;
      margin: 16px 0 10px;
    }
    .sub-title {
      font-size: 10.5pt;
      color: #006699;
      margin: 12px 0 6px;
    }
    .rpt-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 11px 14px;
      margin-bottom: 10px;
      break-inside: avoid;
    }
    .rpt-grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 10px;
    }
    .rpt-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 10px;
    }
    .rpt-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8pt;
      margin: 8px 0 14px;
    }
    .rpt-table th {
      background: #006699;
      color: #ffffff;
      font-family: 'Montserrat', sans-serif;
      font-weight: 600;
      padding: 6px 7px;
      text-align: left;
      border: 1px solid #0284c7;
    }
    .rpt-table td {
      padding: 5.5px 7px;
      border: 1px solid #cbd5e1;
      vertical-align: top;
    }
    .rpt-table tr:nth-child(even) td { background: #f8fafc; }
    .rpt-table--compact th, .rpt-table--compact td {
      padding: 3.5px 3.5px;
      font-size: 6.8pt;
    }
    .rpt-table--cascade {
      table-layout: fixed;
      width: 100%;
    }
    .rpt-table--cascade th,
    .rpt-table--cascade td {
      padding: 3px 2px;
      font-size: 5.5pt;
      overflow-wrap: break-word;
    }
    .mono {
      font-family: 'JetBrains Mono', monospace;
      font-weight: 700;
      font-size: 7.5pt;
      color: #006699;
    }
    .pill {
      display: inline-block;
      padding: 2px 7px;
      border-radius: 999px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 7pt;
      font-weight: 700;
    }
    .pill-crit { background: #fee2e2; color: #b91c1c; }
    .pill-high { background: #ffedd5; color: #c2410c; }
    .pill-med  { background: #fef9c3; color: #a16207; }
    .pill-low  { background: #d1fae5; color: #047857; }
    .pill-ipn  { background: #fdf2f8; color: #6C1D45; }

    .cell-P { background: #006699 !important; color: #ffffff !important; font-weight: 800; font-size: 6.4pt !important; text-align: center; }
    .cell-S { background: #bae6fd !important; color: #0c4a6e !important; font-weight: 800; font-size: 6.4pt !important; text-align: center; }
    .bia-N { background: #f8fafc !important; color: #94a3b8; text-align: center; }
    .bia-B { background: #d1fae5 !important; color: #047857; font-weight: 700; text-align: center; }
    .bia-M { background: #fef9c3 !important; color: #a16207; font-weight: 700; text-align: center; }
    .bia-A { background: #fee2e2 !important; color: #b91c1c; font-weight: 700; text-align: center; }

    .hm-V   { background: #fee2e2 !important; color: #b91c1c; }
    .hm-IV  { background: #ffedd5 !important; color: #c2410c; }
    .hm-III { background: #fef9c3 !important; color: #a16207; }
    .hm-II  { background: #d1fae5 !important; color: #047857; }
    .hm-I   { background: #f1f5f9 !important; color: #64748b; }

    .toc-list {
      list-style: none;
      display: grid;
      gap: 6px;
      margin-top: 12px;
    }
    .toc-list li {
      padding: 6px 10px;
      border-bottom: 1px dashed #cbd5e1;
      font-size: 9.2pt;
      font-weight: 600;
      color: #1e293b;
      text-align: left;
    }
  </style>
</head>
<body>
  <div class="print-toolbar">
    <div>
      <strong>Vista Previa Oficial del Reporte PDF</strong> — GobernanzA Inteligente (${esc(D.meta.claveServicio)}) • <em>En imprimir selecciona: <strong>Márgenes: Predeterminado</strong> y activa <strong>Gráficos de fondo</strong></em>
    </div>
    <div style="display:flex; gap:10px;">
      <button class="btn-save-pdf" onclick="window.print()">Guardar como PDF / Imprimir</button>
      <button class="btn-close-pdf" onclick="window.close()">Cerrar</button>
    </div>
  </div>

  <div class="report-sheet">
    <!-- ==================== 1. PORTADA ==================== -->
    <section class="cover-page">
      <div class="cover-top-logos">
        ${ipnLogoHtml(86)}
        <div class="cover-inst">
          <h1>INSTITUTO POLITÉCNICO NACIONAL</h1>
          <h2>ESCUELA SUPERIOR DE CÓMPUTO “ESCOM”</h2>
          <p>${esc(D.meta.programa)}</p>
        </div>
        ${escomLogoHtml(78)}
      </div>

      <div class="cover-center">
        <div style="margin-bottom:10px;">${giLogoSvg()}</div>
        <div style="font-family:'JetBrains Mono',monospace; font-size:9pt; color:#6C1D45; font-weight:700; letter-spacing:0.08em;">PROYECTO FINAL INTEGRAL • ${esc(D.meta.unidadAprendizaje.toUpperCase())}</div>
        <h1 class="cover-title">${esc(D.meta.servicio)}</h1>
        <div class="cover-subtitle">COBIT 2019 • ITIL V.4 • PMBOK • NCh-ISO 27001:2013 • ISO 22301:2019 • LFPDPPP</div>
        <span class="cover-key-pill">CLAVE OFICIAL DEL SERVICIO: ${esc(D.meta.claveServicio)}</span>

        <div class="cover-meta-box">
          <div><strong>Unidad de Aprendizaje:</strong> ${esc(D.meta.unidadAprendizaje)}</div>
          <div><strong>Profesora Titular:</strong> ${esc(D.meta.profesora)}</div>
          <div><strong>Grupo:</strong> ${esc(D.meta.grupo)}</div>
          <div><strong>Periodo de Ejecución:</strong> ${esc(D.meta.periodoEjecucion)}</div>
          <div style="margin-top:8px; padding-top:8px; border-top:1px dashed #cbd5e1;">
            <strong>Integrantes del Equipo:</strong>
            <ul style="margin:4px 0 0 18px;">
              ${D.meta.equipo.map(m => `<li><strong>${esc(m.nombre)}</strong> — ${esc(m.rol)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </div>

      <div class="cover-footer">
        <strong>Ciudad de México • 04 de Diciembre de 2026</strong><br/>
        Documento consolidado conforme a los 19 puntos oficiales del Proyecto Final de IT Governance (ESCOM - IPN).
      </div>
    </section>

    <!-- ==================== 2. ÍNDICE ==================== -->
    <section>
      <div class="inst-header">
        <div style="display:flex; align-items:center; gap:8px;">
          ${ipnLogoHtml(26)}
          <span><strong>IPN • ESCOM</strong> — IT Governance (${esc(D.meta.grupo)})</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span>${esc(D.meta.empresa)} (${esc(D.meta.claveServicio)}) • Profra. ${esc(D.meta.profesora)}</span>
          ${escomLogoHtml(24)}
        </div>
      </div>
      <h2 class="sec-title">Índice General del Proyecto Final</h2>
      <ul class="toc-list">
        ${tocItems.map(item => `<li>${esc(item)}</li>`).join("")}
      </ul>
    </section>

    <!-- ==================== 3 a 8. IDENTIDAD Y FUNDAMENTOS ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Identidad Corporativa y Alcance", `Clave de Servicio: <strong>${esc(D.meta.claveServicio)}</strong>`)}

      <h2 class="sec-title">3. Introducción</h2>
      ${id.introduccion.map(p => `<p style="margin-bottom:9px;">${esc(p)}</p>`).join("")}

      <h2 class="sec-title">4. Objetivo del Servicio de TI</h2>
      <div class="rpt-box" style="border-left:4px solid #6C1D45;">
        <h3 class="sub-title" style="margin-top:0;">Objetivo General</h3>
        <p>${esc(id.objetivoGeneral)}</p>
      </div>
      <h3 class="sub-title">Objetivos Específicos</h3>
      <ol style="margin:4px 0 12px 18px;">
        ${id.objetivosEspecificos.map(o => `<li style="margin-bottom:5px;">${esc(o)}</li>`).join("")}
      </ol>

      <h2 class="sec-title">5. Descripción del Servicio</h2>
      <p style="margin-bottom:8px;">${esc(id.descripcionServicio.resumen)}</p>
      <div class="rpt-grid-2">
        <div class="rpt-box" style="border-top:3px solid #059669;">
          <strong style="color:#047857;">✓ Dentro del Alcance Consultivo</strong>
          <ul style="margin:6px 0 0 16px; font-size:8.4pt;">
            ${id.descripcionServicio.incluye.map(i => `<li style="margin-bottom:4px;">${esc(i)}</li>`).join("")}
          </ul>
        </div>
        <div class="rpt-box" style="border-top:3px solid #dc2626;">
          <strong style="color:#b91c1c;">✕ Exclusiones Estrictas</strong>
          <ul style="margin:6px 0 0 16px; font-size:8.4pt;">
            ${id.descripcionServicio.excluye.map(e => `<li style="margin-bottom:4px;">${esc(e)}</li>`).join("")}
          </ul>
        </div>
      </div>

      <div class="rpt-grid-2">
        <div class="rpt-box" style="border-left:4px solid #6C1D45;">
          <h2 class="sec-title" style="margin-top:0; font-size:11.5pt;">6. Misión de la Empresa</h2>
          <p style="font-size:8.7pt;">${esc(id.mision)}</p>
        </div>
        <div class="rpt-box" style="border-left:4px solid #006699;">
          <h2 class="sec-title" style="margin-top:0; font-size:11.5pt;">7. Visión de la Empresa</h2>
          <p style="font-size:8.7pt;">${esc(id.vision)}</p>
        </div>
      </div>

      <h2 class="sec-title">8. Valores de la Empresa</h2>
      <table class="rpt-table">
        <thead><tr><th style="width:28%;">Valor Corporativo</th><th>Descripción y Aplicación Metodológica</th></tr></thead>
        <tbody>
          ${id.valores.map(v => `<tr><td><strong>${esc(v.titulo)}</strong></td><td>${esc(v.detalle)}</td></tr>`).join("")}
        </tbody>
      </table>
    </section>

    <!-- ==================== 9 y 10. METAS CORPORATIVAS Y METAS DE TI (BSC / COBIT) ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Balanced Scorecard & COBIT 2019", `${esc(D.meta.empresa)} (${esc(D.meta.claveServicio)})`)}

      <h2 class="sec-title">9. Metas Corporativas (COBIT 2019 — 1 por Dimensión BSC)</h2>
      <table class="rpt-table">
        <thead><tr><th>Dimensión BSC</th><th>ID / COBIT EG</th><th>Enunciado de Meta Corporativa</th><th>KPI y Meta</th></tr></thead>
        <tbody>
          ${D.bsc.map(r => `
            <tr>
              <td><strong>${esc(r.dimension)}</strong></td>
              <td><span class="mono">${esc(r.metaCorporativa.id)}</span><br/><span style="font-size:7.2pt; color:#64748b;">${esc(r.metaCorporativa.cobitEG)}</span></td>
              <td>${esc(r.metaCorporativa.enunciado)}</td>
              <td>${esc(r.metaCorporativa.kpi)}<br/><span class="pill pill-low">${esc(r.metaCorporativa.metaValor)}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <h2 class="sec-title">10. Metas de TI (COBIT 2019 — 1 por Dimensión BSC)</h2>
      <table class="rpt-table">
        <thead><tr><th>Dimensión BSC</th><th>ID / COBIT AG</th><th>Enunciado de Meta de TI (Alineamiento)</th><th>KPI y Umbral</th></tr></thead>
        <tbody>
          ${D.bsc.map(r => `
            <tr>
              <td><strong>${esc(r.dimension)}</strong></td>
              <td><span class="mono">${esc(r.metaTI.id)}${r.metaTI.mapaRef ? ' ↔ ' + esc(r.metaTI.mapaRef) : ''}</span><br/><span style="font-size:7.2pt; color:#64748b;">${esc(r.metaTI.cobitAG)}</span></td>
              <td>${esc(r.metaTI.enunciado)}</td>
              <td>${esc(r.metaTI.kpi)}<br/><span class="pill pill-ipn">${esc(r.metaTI.metaValor)}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <h3 class="sub-title">Justificación Estratégica por Dimensión</h3>
      ${D.bsc.map(r => `
        <div class="rpt-box">
          <strong>${esc(r.dimension)}:</strong> ${esc(r.justificacion)}
        </div>
      `).join("")}
    </section>

    <!-- ==================== 11. CASCADA DE METAS ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 1: Cascada de Metas COBIT 2019", "20 Metas × 19 Objetivos (P: Primaria • S: Secundaria)")}
      <h2 class="sec-title">11. Cascada de Metas (Relaciones Primarias P y Secundarias S)</h2>
      <table class="rpt-table rpt-table--cascade">
        <thead>
          <tr>
            <th style="width:6%;">Dim.</th>
            <th style="width:28%;">Meta Estratégica</th>
            ${D.cobitColumns.map(c => `<th style="text-align:center; font-size:5.1pt;">${c}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${D.cascadaMetas.map(row => `
            <tr>
              <td style="font-size:6.4pt;"><strong>${esc(row.id)}</strong>${row.corp ? ' ★' : ''}</td>
              <td style="font-size:6.8pt;">${esc(row.meta)}</td>
              ${D.cobitColumns.map(col => {
                const v = row.rel[col] || "";
                return `<td class="${v ? 'cell-' + v : ''}">${v}</td>`;
              }).join("")}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>

    <!-- ==================== 12. MAPA ESTRATÉGICO ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 2: Mapa Estratégico Multicapa", "Selección Dual: 1 Meta Corporativa + 1 Meta de TI")}
      <h2 class="sec-title">12. Mapa Estratégico (COBIT 2019 / Balanced Scorecard)</h2>
      <p style="margin-bottom:10px;">Arquitectura causa-efecto de las 4 dimensiones del Balanced Scorecard, destacando los pares seleccionados (1 Meta Corporativa ★ y 1 Meta de TI ◆) y sus relaciones de impulso hacia la cumbre financiera (F1). <strong>Equivalencia con Sección 10 (Metas de TI):</strong> <span class="mono">TI-F1 ↔ F3</span> • <span class="mono">TI-C1 ↔ C4</span> • <span class="mono">TI-P1 ↔ P5</span> • <span class="mono">TI-A1 ↔ A3</span>.</p>
      ${lanes.map(lane => {
        const items = D.cascadaMetas.filter(m => m.dim === lane.key);
        const dual = D.mapaSeleccionDual[lane.key] || [];
        const tiEquivMap = { F3: "TI-F1", C4: "TI-C1", P5: "TI-P1", A3: "TI-A1" };
        return `
          <div class="rpt-box" style="border-left:4px solid ${lane.color};">
            <div style="font-family:'Montserrat',sans-serif; font-weight:600; font-size:9.2pt; color:${lane.color}; margin-bottom:6px;">${esc(lane.label)}</div>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap:6px;">
              ${items.map(item => {
                const isDual = dual.includes(item.id);
                const tiTag = tiEquivMap[item.id];
                const targets = (D.mapaEnlaces[item.id] || []).join(", ") || "Meta Final";
                return `
                  <div style="padding:6px 8px; border-radius:6px; border:${isDual ? '1.8px solid ' + lane.color : '1px solid #cbd5e1'}; background:${isDual ? '#ffffff' : '#f8fafc'}; font-size:7.2pt;">
                    <div style="font-family:'JetBrains Mono',monospace; font-weight:700; color:${lane.color};">${item.id} ${item.corp ? '★ CORP' : (tiTag ? '◆ ' + tiTag : '')}</div>
                    <div style="margin:2px 0;">${esc(item.meta)}</div>
                    <div style="font-size:6.6pt; color:#64748b;">Impulsa → ${esc(targets)}</div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
    </section>

    <!-- ==================== 13. CASO DE NEGOCIO ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Prácticas 3 y 4: Caso de Negocio", `Clave Oficial: <strong>${esc(D.meta.claveServicio)}</strong> • ${esc(cn.fechaElaboracion)}`)}
      <h2 class="sec-title">13. Caso de Negocio (Formato Institucional IPN — Secciones 1 a 11)</h2>

      <h3 class="sub-title">Antecedentes</h3>
      ${cn.antecedentes.map(p => `<p style="margin-bottom:7px;">${esc(p)}</p>`).join("")}

      <h3 class="sub-title">Justificación Técnica (3 Dominios Normativos)</h3>
      <div class="rpt-grid-3">
        ${cn.pilaresTecnicos.map(pil => `<div class="rpt-box"><strong>${esc(pil.dominio)}</strong><p style="font-size:8pt; margin-top:4px;">${esc(pil.detalle)}</p></div>`).join("")}
      </div>

      <h3 class="sub-title">Cronograma de Alto Nivel — 15 Semanas (24 Ago – 04 Dic 2026)</h3>
      <table class="rpt-table">
        <thead><tr><th>Fase</th><th>Nombre</th><th>Periodo</th><th>Entregable Auditable</th></tr></thead>
        <tbody>
          ${cn.cronograma15Semanas.map(g => `<tr><td><span class="mono">${esc(g.fase)}</span><br/>${esc(g.semanas)}</td><td><strong>${esc(g.nombre)}</strong></td><td>${esc(g.inicio)} – ${esc(g.fin)}</td><td>${esc(g.entregable)}</td></tr>`).join("")}
        </tbody>
      </table>

      <h3 class="sub-title">Evaluación Económica y Estudio de Mercado</h3>
      <div class="rpt-box">
        <p style="margin-bottom:8px;">${esc(cn.economia.estudioMercado)}</p>
        <div style="display:flex; height:22px; border-radius:999px; overflow:hidden; margin:8px 0; font-family:'JetBrains Mono',monospace; font-size:7.5pt; font-weight:700;">
          <div style="width:64.4%; background:#006699; color:#fff; display:flex; align-items:center; justify-content:center;">Costos Directos: $312,500 MXN (64.4%)</div>
          <div style="width:35.6%; background:#059669; color:#fff; display:flex; align-items:center; justify-content:center;">Utilidad Bruta: $172,500 MXN (35.5%)</div>
        </div>
        <div style="font-size:8.2pt;">
          <strong>Precio Base:</strong> ${esc(cn.economia.inversionProyectoBase)}<br/>
          <strong>Utilidad Estimada:</strong> ${esc(cn.economia.utilidadBrutaEstimada)}<br/>
          <strong>Mantenimiento / Operación / Adquisiciones:</strong> ${esc(cn.economia.costosMantenimiento)}
        </div>
      </div>

      <h3 class="sub-title">Riesgos Clave, Indicadores (KPI) y Personal Involucrado</h3>
      <table class="rpt-table">
        <thead><tr><th>Indicador (KPI)</th><th>Tipo</th><th>Fórmula de Medición y Meta</th></tr></thead>
        <tbody>
          ${cn.indicadores.map(ind => `<tr><td><strong>${esc(ind.nombre)}</strong></td><td>${esc(ind.tipo)}</td><td><span class="mono">${esc(ind.formula)}</span></td></tr>`).join("")}
        </tbody>
      </table>
      <table class="rpt-table">
        <thead><tr><th>Perfil Especializado</th><th>Titular</th><th>Cant.</th><th>Contratación</th></tr></thead>
        <tbody>
          ${cn.personalInvolucrado.map(p => `<tr><td><strong>${esc(p.perfil)}</strong></td><td>${esc(p.titular)}</td><td>${p.numero}</td><td>${esc(p.contratacion)}</td></tr>`).join("")}
        </tbody>
      </table>

      <h3 class="sub-title">Glosario Técnico Oficial</h3>
      <div class="rpt-grid-2">
        ${cn.glosario.map(g => `<div class="rpt-box" style="padding:8px 10px;"><span class="mono">${esc(g.concepto)}</span>: <span style="font-size:8pt;">${esc(g.descripcion)}</span></div>`).join("")}
      </div>
    </section>

    <!-- ==================== 14. CÉDULA DE SERVICIO ITIL V.4 ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 5: Cédula de Servicio ITIL V.4", `ID Servicio: <strong>${esc(itil.identificacion.idServicio)}</strong>`)}
      <h2 class="sec-title">14. Cédula de Servicio de TI Completa (ITIL V.4)</h2>
      <table class="rpt-table">
        <tbody>
          <tr><th style="width:28%;">ID y Nombre</th><td><span class="mono">${esc(itil.identificacion.idServicio)}</span> — <strong>${esc(itil.identificacion.nombre)}</strong></td></tr>
          <tr><th>Categoría / Tipo</th><td>${esc(itil.identificacion.categoria)} • ${esc(itil.identificacion.tipoServicio)}</td></tr>
          <tr><th>Estado y Ciclo</th><td>${esc(itil.identificacion.estadoCicloVida)}</td></tr>
          <tr><th>Propietarios / Roles</th><td>${esc(itil.identificacion.propietarioServicio)} | ${esc(itil.identificacion.gestorSeguridadRiesgo)} | ${esc(itil.identificacion.gestorNivelServicio)}</td></tr>
          <tr><th>Usuarios Objetivo</th><td>${esc(itil.identificacion.usuariosObjetivo)}</td></tr>
        </tbody>
      </table>

      <div class="rpt-grid-2">
        <div class="rpt-box" style="border-left:4px solid #006699;"><strong>Utilidad (Fit for Purpose):</strong><p style="font-size:8.3pt; margin-top:4px;">${esc(itil.propuestaValor.utilidad)}</p></div>
        <div class="rpt-box" style="border-left:4px solid #059669;"><strong>Garantía (Fit for Use):</strong><p style="font-size:8.3pt; margin-top:4px;">${esc(itil.propuestaValor.garantia)}</p></div>
      </div>

      <h3 class="sub-title">Paquetes del Servicio, Acuerdos SLA, OLA/UC y Escalamiento</h3>
      <table class="rpt-table">
        <thead><tr><th>Código</th><th>Paquete</th><th>Duración</th><th>Entregables</th></tr></thead>
        <tbody>${itil.paquetesServicio.map(p => `<tr><td><span class="mono">${esc(p.codigo)}</span></td><td><strong>${esc(p.nombre)}</strong></td><td>${esc(p.duracion)}</td><td>${esc(p.entregables)}</td></tr>`).join("")}</tbody>
      </table>
      <table class="rpt-table">
        <thead><tr><th>Métrica SLA</th><th>Objetivo</th><th>Ventana</th><th>Acción / Crédito</th></tr></thead>
        <tbody>${itil.slas.map(s => `<tr><td><strong>${esc(s.metrica)}</strong></td><td><span class="mono">${esc(s.objetivo)}</span></td><td>${esc(s.ventana)}</td><td>${esc(s.penalizacionBonificacion)}</td></tr>`).join("")}</tbody>
      </table>
      <table class="rpt-table">
        <thead><tr><th>Acuerdo (OLA / UC)</th><th>Partes</th><th>Compromiso</th></tr></thead>
        <tbody>${itil.olasUcs.map(o => `<tr><td><span class="mono">${esc(o.tipo)}</span></td><td>${esc(o.partes)}</td><td>${esc(o.compromiso)}</td></tr>`).join("")}</tbody>
      </table>
      <table class="rpt-table">
        <thead><tr><th>Nivel de Escalamiento</th><th>Responsable</th><th>Tiempo</th><th>Alcance</th></tr></thead>
        <tbody>${itil.escalamiento.map(e => `<tr><td><strong>${esc(e.nivel)}</strong></td><td>${esc(e.responsable)}</td><td><span class="mono">${esc(e.tiempo)}</span></td><td>${esc(e.alcance)}</td></tr>`).join("")}</tbody>
      </table>
    </section>

    <!-- ==================== 15. INVENTARIO DE ACTIVOS ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 7: Inventario de Activos (A.8)", "NCh-ISO 27001:2013 • 14 Activos Únicos")}
      <h2 class="sec-title">15. Inventario de Activos de Información (4 Procesos • 14 Activos)</h2>
      <div class="rpt-grid-3">
        ${D.esquemaEtiquetado.map(e => `<div class="rpt-box"><strong>${esc(e.nivel)}</strong><p style="font-size:7.6pt; margin:4px 0;">${esc(e.regla)}</p><div class="mono">${e.activos.join(", ")}</div></div>`).join("")}
      </div>
      <table class="rpt-table rpt-table--compact">
        <thead><tr><th>Proceso</th><th>ID</th><th>Activo</th><th>Descripción</th><th>Clasificación</th><th>Relación</th><th>Propietario</th></tr></thead>
        <tbody>
          ${D.activos.map(a => `
            <tr>
              <td><span class="mono">${a.proceso}</span></td>
              <td><span class="mono">${a.id}</span></td>
              <td><strong>${esc(a.nombre)}</strong></td>
              <td>${esc(a.descripcion)}</td>
              <td>${esc(a.clasificacionTexto)}</td>
              <td><span class="mono">${a.relacionados.join(", ")}</span></td>
              <td>${esc(a.propietario)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>

    <!-- ==================== 16. MATRIZ DE RIESGOS E IC ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 8: Matriz de Riesgos e IC", "NCh-ISO 27001:2013 • 9 IC (Grados IV y V)")}
      <h2 class="sec-title">16. Matriz de Riesgos e Infraestructuras Críticas (ISO 27000)</h2>

      <div class="rpt-box">
        <h3 class="sub-title" style="margin-top:0;">Gráfica de Espectro de Riesgo Residual (14 Activos)</h3>
        ${buildRiskBarChartSvg(D.activos)}
      </div>

      <div class="rpt-box">
        <h3 class="sub-title" style="margin-top:0;">Mapa de Calor 5×5 de Criticidad (Impacto × Interdependencia — 9 IC)</h3>
        ${buildHeatmap5x5Html(D.activos)}
      </div>

      <h3 class="sub-title">Matriz CID, Ponderación (Valor3 / Valor4) y Riesgo Residual</h3>
      <table class="rpt-table rpt-table--compact">
        <thead><tr><th>ID</th><th>Activo</th><th>C/I/D</th><th>V3</th><th>V4</th><th>Prob</th><th>Riesgo</th><th>Nivel</th><th>IC</th><th>Controles NCh-ISO 27001:2013</th></tr></thead>
        <tbody>
          ${D.activos.map(a => `
            <tr>
              <td><span class="mono">${a.id}</span></td>
              <td><strong>${esc(a.nombre)}</strong></td>
              <td>${a.cid.c}/${a.cid.i}/${a.cid.d} (${a.cid.total})</td>
              <td>${a.pondVuln.valor3}</td>
              <td>${a.pondAmenaza.valor4}</td>
              <td>${a.riesgoCalc.prob}</td>
              <td><strong>${a.riesgoCalc.total}</strong></td>
              <td><span class="pill ${a.riesgoCalc.nivel === 'Crítico' ? 'pill-crit' : a.riesgoCalc.nivel === 'Alto' ? 'pill-high' : a.riesgoCalc.nivel === 'Medio' ? 'pill-med' : 'pill-low'}">${esc(a.riesgoCalc.nivel)}</span></td>
              <td>${a.ic.esIC ? '<strong>Sí (' + a.ic.criticidad + ')</strong>' : 'No (' + a.ic.criticidad + ')'}</td>
              <td>${esc(a.controlesISO)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </section>

    <!-- ==================== 17. BIA TÁCTICO ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 9: BIA Táctico (ISO 22301:2019)", `${esc(bt.metaDoc.fecha)} • Versión ${esc(bt.metaDoc.version)}`)}
      <h2 class="sec-title">17. Análisis de Impacto al Negocio (BIA) Táctico — 4 Procesos</h2>
      ${bt.introduccion.map(p => `<p style="margin-bottom:6px;">${esc(p)}</p>`).join("")}
      <p style="margin-bottom:10px;"><strong>Objetivo:</strong> ${esc(bt.objetivo)}</p>

      <div class="rpt-box">
        <h3 class="sub-title" style="margin-top:0;">Gráfica Comparativa de Ventanas RTO vs. MTPoD y Nivel Mínimo MBCO</h3>
        ${buildBiaTacticoChartSvg(bt.procesosBIA)}
      </div>

      ${bt.procesosBIA.map(proc => `
        <div class="rpt-box" style="margin-top:12px;">
          <h3 class="sub-title" style="margin-top:0; color:#6C1D45;">${esc(proc.num)}: ${esc(proc.nombre)} (${proc.id})</h3>
          <div style="font-size:8.2pt; margin-bottom:6px;">
            <strong>Responsable:</strong> ${esc(proc.responsable)} •
            <strong>MTPoD:</strong> <span class="pill pill-ipn">${esc(proc.mtpod)}</span> •
            <strong>RTO:</strong> <span class="pill pill-crit">${esc(proc.rto)}</span> •
            <strong>MBCO:</strong> <span class="pill pill-low">&ge; ${proc.mbcoPct}%</span>
          </div>
          <p style="font-size:8.2pt; margin-bottom:6px;"><strong>MBCO:</strong> ${esc(proc.mbcoTexto)}</p>
          <table class="rpt-table rpt-table--compact">
            <thead><tr><th>Tipo de Impacto</th>${bt.horizontes.map(h => `<th style="text-align:center;">${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${bt.tiposImpacto.map((t, ri) => `<tr><td>${esc(t)}</td>${proc.matrizImpacto[ri].map(v => `<td class="bia-${v}">${v}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
          <table class="rpt-table rpt-table--compact">
            <thead><tr><th>ID</th><th>Actividad</th><th>Estrategia de Continuidad Operacional</th></tr></thead>
            <tbody>${proc.actividades.map(a => `<tr><td><span class="mono">${esc(a.id)}</span></td><td>${esc(a.nombre)}</td><td>${esc(a.estrategia)}</td></tr>`).join("")}</tbody>
          </table>
          <div style="font-size:7.8pt;">
            <strong>Recibe de:</strong> ${proc.recibeDe.map(esc).join(" | ")}<br/>
            <strong>Envía a:</strong> ${proc.enviaA.map(esc).join(" | ")}
          </div>
        </div>
      `).join("")}
    </section>

    <!-- ==================== 18. BIA OPERACIONAL ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 9: BIA Operacional (ISO 22301:2019)", "31 Recursos Críticos • RPO 4h / 24h")}
      <h2 class="sec-title">18. Análisis de Impacto al Negocio (BIA) Operacional</h2>
      ${bo.introduccion.map(p => `<p style="margin-bottom:6px;">${esc(p)}</p>`).join("")}
      <p style="margin-bottom:8px;"><strong>Objetivo:</strong> ${esc(bo.objetivo)}</p>

      <div class="rpt-box">
        <h3 class="sub-title" style="margin-top:0;">Distribución de los 31 Recursos Críticos por Prioridad</h3>
        ${buildBiaOpDonutSvg(bo)}
      </div>

      <h3 class="sub-title">Puntos de Recuperación Objetivo (RPO)</h3>
      <p style="margin-bottom:6px; font-size:8.4pt;">${esc(bo.rpoDefinicion)}</p>
      <table class="rpt-table">
        <thead><tr><th>Activo / Repositorio</th><th>RPO</th><th>Frecuencia</th><th>Mecanismo de Resguardo</th></tr></thead>
        <tbody>${bo.rpoTabla.map(r => `<tr><td><strong>${esc(r.activo)}</strong></td><td><span class="pill ${r.horas <= 4 ? 'pill-crit' : 'pill-ipn'}">${esc(r.rpo)}</span></td><td>${esc(r.frecuencia)}</td><td>${esc(r.mecanismo)}</td></tr>`).join("")}</tbody>
      </table>

      <h3 class="sub-title">Priorización de Recursos Críticos (8 Categorías • 31 Recursos)</h3>
      <table class="rpt-table rpt-table--compact">
        <thead><tr><th>Categoría</th><th>Recurso</th><th>Descripción / Formato</th><th>P1</th><th>P2</th><th>P3</th></tr></thead>
        <tbody>
          ${bo.categorias.flatMap(c => c.recursos.map(r => `
            <tr>
              <td><strong>${esc(c.nombre)}</strong></td>
              <td>${esc(r.nombre)}</td>
              <td>${esc(r.descripcion)}</td>
              <td style="text-align:center;">${r.prioridad === 1 ? '<strong>X</strong>' : ''}</td>
              <td style="text-align:center;">${r.prioridad === 2 ? '<strong>X</strong>' : ''}</td>
              <td style="text-align:center;">${r.prioridad === 3 ? '<strong>X</strong>' : ''}</td>
            </tr>
          `)).join("")}
        </tbody>
      </table>
    </section>

    <!-- ==================== 19. PLAN DE CONTINUIDAD (BCP) ==================== -->
    <section class="sec-break">
      ${instHeaderHtml("<strong>IPN • ESCOM</strong> — Práctica 10: Plan de Continuidad (BCP)", esc(bcp.metaDoc.normas))}
      <h2 class="sec-title">19. Plan de Continuidad del Negocio (BCP — ISO 22301:2019 & Green IT)</h2>
      ${bcp.introduccion.map(p => `<p style="margin-bottom:6px;">${esc(p)}</p>`).join("")}
      <ul style="margin:6px 0 10px 18px; font-size:8.4pt;">${bcp.alineacion.map(a => `<li style="margin-bottom:4px;">${esc(a)}</li>`).join("")}</ul>

      <h3 class="sub-title">Comité de Continuidad del Negocio (CCN) y Protocolo de Comunicación</h3>
      <table class="rpt-table">
        <thead><tr><th>Rol CCN</th><th>Titular / Suplente</th><th>Responsabilidades Clave</th><th>Canal</th></tr></thead>
        <tbody>${bcp.comiteCCN.map(c => `<tr><td><strong>${esc(c.rol)}</strong></td><td><strong>T:</strong> ${esc(c.titular)}<br/><strong>S:</strong> ${esc(c.suplente)}</td><td>${esc(c.responsabilidades)}</td><td><span class="mono">${esc(c.canal)}</span></td></tr>`).join("")}</tbody>
      </table>
      <div class="rpt-grid-3">
        ${bcp.protocoloComunicacion.map(p => `<div class="rpt-box"><strong>${esc(p.tipo)} (${esc(p.tiempo)})</strong><p style="font-size:7.8pt; margin-top:4px;">${esc(p.detalle)}</p></div>`).join("")}
      </div>

      <div class="rpt-box">
        <h3 class="sub-title" style="margin-top:0;">Gráfica de Tiempos de Recuperación (RTO) en los 5 Escenarios Críticos</h3>
        ${buildBcpRtoChartSvg(bcp.escenarios)}
      </div>

      <table class="rpt-table">
        <thead><tr><th>Escenario de Disrupción</th><th>Activos IC</th><th>Estrategia de Continuidad y Recuperación</th><th>Resp. / RTO</th></tr></thead>
        <tbody>${bcp.escenarios.map(e => `<tr><td><strong>${e.num}. ${esc(e.escenario)}</strong></td><td><span class="mono">${esc(e.activos)}</span></td><td>${esc(e.estrategia)}</td><td>${esc(e.responsable)}<br/><span class="pill pill-crit">${esc(e.rtoTexto)}</span></td></tr>`).join("")}</tbody>
      </table>

      <h3 class="sub-title">Procedimientos Operativos por Fase de Contingencia</h3>
      <div class="rpt-grid-2">
        ${bcp.fasesContingencia.map(f => `
          <div class="rpt-box">
            <strong>${esc(f.fase)}: ${esc(f.titulo)} • ${esc(f.ventana)}</strong>
            <ul style="margin:5px 0 0 16px; font-size:7.9pt;">${f.pasos.map(p => `<li style="margin-bottom:3px;">${esc(p)}</li>`).join("")}</ul>
          </div>
        `).join("")}
      </div>

      <div style="break-inside:avoid; page-break-inside:avoid;">
        <h3 class="sub-title">Estrategia de Respaldos 3-2-1-1-0 y Optimización Energética (Green IT)</h3>
        <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:6px; margin-bottom:10px;">
          ${bcp.regla32110.map(d => `<div class="rpt-box" style="text-align:center; padding:8px; margin-bottom:0;"><div style="font-family:'Montserrat',sans-serif; font-size:15pt; font-weight:700; color:#6C1D45;">${esc(d.num)}</div><strong style="font-size:7.5pt;">${esc(d.titulo)}</strong><div style="font-size:6.8pt; color:#475569; margin-top:3px;">${esc(d.detalle)}</div></div>`).join("")}
        </div>
      </div>
      <div class="rpt-grid-2">
        ${bcp.greenIT.map(g => `<div class="rpt-box" style="border-left:3px solid #059669;"><strong>${esc(g.titulo)}</strong><p style="font-size:7.9pt; margin-top:3px;">${esc(g.detalle)}</p></div>`).join("")}
      </div>

      <h3 class="sub-title">Programa Anual de Pruebas, Simulacros y Mantenimiento</h3>
      <table class="rpt-table">
        <thead><tr><th>Tipo de Prueba</th><th>Frecuencia</th><th>Objetivo y Alcance</th><th>Métrica de Éxito</th><th>Responsable</th></tr></thead>
        <tbody>${bcp.pruebas.map(pr => `<tr><td><strong>${esc(pr.tipo)}</strong></td><td>${esc(pr.frecuencia)}</td><td>${esc(pr.objetivo)}</td><td><span class="mono">${esc(pr.metrica)}</span></td><td>${esc(pr.responsable)}</td></tr>`).join("")}</tbody>
      </table>
      <p style="font-size:8.3pt; margin-bottom:10px;"><strong>Mantenimiento y revisión anual:</strong> ${esc(bcp.mantenimiento)}</p>

      <h3 class="sub-title">Referencias Normativas y Bibliográficas</h3>
      <div style="font-size:7.8pt; display:grid; gap:4px;">
        ${bcp.referencias.map(r => `<div>${esc(r)}</div>`).join("")}
      </div>
    </section>
  </div>
</body>
</html>`;
  }

  window.generateOfficialPdfReport = function () {
    const win = window.open("", "_blank");
    if (!win) {
      alert("Por favor permite las ventanas emergentes (pop-ups) para abrir la vista previa y exportar el Reporte PDF.");
      return;
    }
    win.document.open();
    win.document.write(buildReportHtml());
    win.document.close();
    win.focus();
  };
})();
