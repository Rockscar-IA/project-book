// ===== DEMO HTML GENERATORS =====
// Each returns a self-contained animated mini-UI for one project
// Animations restart every 30s via startDemo()

const DEMOS = {

  terminal: (title, lines) => `
<div class="demo-win demo-terminal">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">${title}</span></div>
  <div class="win-body dt-body">
    ${lines.map((l,i)=>`<div class="dt-line" style="--d:${i*1.5}s">${l}</div>`).join('')}
    <div class="dt-line" style="--d:${lines.length*1.5}s"><span class="dt-prompt">$</span> <span class="dt-cursor blink">▋</span></div>
  </div>
</div>`,

  textgen: (sku, brand, titulo, pct) => `
<div class="demo-win demo-textgen">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">Generador SEO · pedidos.com</span></div>
  <div class="win-body">
    <div class="tg-sku-bar"><span class="tg-label">SKU</span><span class="tg-sku-val">${sku}</span><span class="tg-label" style="margin-left:.5rem">MARCA</span><span class="tg-sku-val" style="color:#a5b4fc">${brand}</span></div>
    <div class="tg-prog-bar"><div class="tg-prog-fill running" style="--dur:10s;--d:0.5s"></div></div>
    <div class="tg-editor">
      <div class="tg-text" id="tg-txt-${sku}"></div>
    </div>
    <div class="tg-actions">
      <div class="tg-btn tg-approve running" style="--d:12s">✓ Aprobar</div>
      <div class="tg-btn tg-reject running" style="--d:12s">✗ Rechazar</div>
    </div>
  </div>
</div>`,

  dashboard: (title, kpis, bars) => `
<div class="demo-win demo-dashboard">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">${title}</span></div>
  <div class="win-body">
    <div class="db-kpis">
      ${kpis.map((k,i)=>`<div class="db-kpi"><div class="db-kpi-label">${k.label}</div><div class="db-kpi-val running" style="--d:${i*0.4+0.3}s">${k.val}</div><div class="db-kpi-delta">${k.delta}</div></div>`).join('')}
    </div>
    <div class="db-chart">
      ${bars.map((b,i)=>`<div class="db-bar2 running" style="height:${b.h}%;background:${b.c};--d:${i*0.15+0.8}s"></div>`).join('')}
    </div>
  </div>
</div>`,

  table: (title, cols, rows) => `
<div class="demo-win demo-table">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">${title}</span></div>
  <div class="win-body">
    <div class="tbl-head" style="grid-template-columns:${cols.map(c=>c.w).join(' ')}">
      ${cols.map(c=>`<span>${c.label}</span>`).join('')}
    </div>
    <div class="tbl-body">
      ${rows.map((r,i)=>`
        <div class="tbl-row running" style="grid-template-columns:${cols.map(c=>c.w).join(' ')};--d:${i*0.6+0.5}s">
          ${r.map((cell,j)=>`<span class="tbl-cell ${cols[j].cls||''}">${cell}</span>`).join('')}
        </div>`).join('')}
    </div>
  </div>
</div>`,

  consola: (module, items, cards) => `
<div class="demo-win demo-consola">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">Consola Central · pedidos.com</span></div>
  <div class="win-body">
    <div class="cs2-sidebar">
      <div class="cs2-logo">⬡ Consola</div>
      ${items.map((it,i)=>`<div class="cs2-item${i===0?' active':''}">${it}</div>`).join('')}
    </div>
    <div class="cs2-main">
      <div class="cs2-title running" style="--d:0.3s">${module}</div>
      ${cards.map((c,i)=>`
        <div class="cs2-card running" style="--d:${i*0.5+0.8}s">
          <div class="cs2-card-label">${c.label}</div>
          <div class="cs2-card-val">${c.val}</div>
          <div class="cs2-card-sub">${c.sub}</div>
        </div>`).join('')}
    </div>
  </div>
</div>`,

  imagegrid: (title, prog, cells) => `
<div class="demo-win demo-imagegrid">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">${title}</span></div>
  <div class="win-body">
    <div class="ig2-progress">
      <div class="ig2-prog-label">Descargando imágenes... ${prog}</div>
      <div class="ig2-prog-bg"><div class="ig2-prog-fill running" style="--dur:18s;--d:0.2s"></div></div>
    </div>
    <div class="ig2-grid">
      ${cells.map((c,i)=>`
        <div class="ig2-cell done" style="--d:${i*0.8+0.5}s">
          <span class="ig2-sku">${c}</span>
        </div>`).join('')}
    </div>
  </div>
</div>`,

  scraper: (url, fields) => `
<div class="demo-win demo-scraper">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">Web Scraper · pedidos.com</span></div>
  <div class="win-body">
    <div class="sc-urlbar"><span class="sc-url">${url}</span><span class="sc-status">● SCRAPING</span></div>
    <div class="sc-data">
      ${fields.map((f,i)=>`
        <div class="sc-row running" style="--d:${i*0.7+0.3}s">
          <span class="sc-dot"></span>
          <span class="sc-key">${f.k}</span>
          <span class="sc-val">${f.v}</span>
        </div>`).join('')}
    </div>
  </div>
</div>`,

  form: (title, fields) => `
<div class="demo-win demo-form">
  <div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span><span class="win-title">${title}</span></div>
  <div class="win-body">
    ${fields.map(f=>`
      <div class="fm-field">
        <div class="fm-label">${f.label}</div>
        <div class="fm-input${f.active?' active':''}">${f.val}</div>
      </div>`).join('')}
    <div class="fm-submit running" style="--d:3s">Generar Cotización PDF</div>
  </div>
</div>`
};

// ===== PER-PROJECT DEMO HTML =====
const COLS = {
  sku: {label:'SKU', w:'2fr', cls:'mono'},
  prod: {label:'Producto', w:'3fr', cls:''},
  precio: {label:'Precio', w:'1.5fr', cls:'green'},
  comp: {label:'Competencia', w:'1.5fr', cls:''},
  dif: {label:'Dif.', w:'1fr', cls:'red'},
  stock: {label:'Stock', w:'1fr', cls:'green'},
  margen: {label:'Margen', w:'1fr', cls:'green'},
  estado: {label:'Estado', w:'1.5fr', cls:''},
  cat: {label:'Categoría', w:'2fr', cls:'muted'},
  dias: {label:'Días cob.', w:'1fr', cls:''},
  sug: {label:'Sugerido', w:'1fr', cls:'green'},
};

function getProjectDemo(p) {
  switch(p.id) {
    case 1: return DEMOS.consola('Dashboard Principal',
      ['🏠 Dashboard','📦 Catálogo','🤖 Agentes','📊 Reportes','⚙️ Config'],
      [{label:'Módulos activos',val:'8',sub:'↑ +2 este mes'},{label:'Sesiones hoy',val:'34',sub:'↑ Usuarios autenticados'},{label:'Estado servidor',val:'✓ Online',sub:'Servidor en línea'}]);

    case 2: return DEMOS.terminal('agente_similares.py',[
      '<span class="dt-prompt">$</span> python3 agente_similares.py',
      '<span class="dt-ok">[11:30:01]</span> Descargando datafeed XML...',
      '<span class="dt-ok">[11:30:03]</span> 4,874 SKUs encontrados ✓',
      '<span class="dt-ok">[11:30:04]</span> Calculando similitud <span class="dt-sku">MAE-LAP-001</span>... ✓',
      '<span class="dt-ok">[11:30:05]</span> Calculando similitud <span class="dt-sku">MAE-LAP-002</span>... ✓',
      '<span class="dt-ok">[11:30:06]</span> Calculando similitud <span class="dt-sku">DEL-DES-001</span>... ✓',
      '<span class="dt-ok">[11:30:15]</span> JSONs generados: 4,874 ✓',
      '<span class="dt-ok">[11:30:17]</span> Sync a GCS completado ✓',
    ]);

    case 3: return DEMOS.terminal('agente_relacionados.py',[
      '<span class="dt-prompt">$</span> python3 agente_relacionados.py',
      '<span class="dt-ok">[09:00:01]</span> Iniciando delta diario...',
      '<span class="dt-ok">[09:00:03]</span> Regla: max 1 SKU por categoría ✓',
      '<span class="dt-ok">[09:00:04]</span> <span class="dt-sku">MAE-LAP-001</span> → Mouse, Teclado, Hub... ✓',
      '<span class="dt-ok">[09:00:05]</span> <span class="dt-sku">MAE-AIO-003</span> → Soporte, Webcam... ✓',
      '<span class="dt-warn">[09:00:06]</span> <span class="dt-sku">HP-DES-011</span> SKU inactivo → reemplazado ✓',
      '<span class="dt-ok">[09:00:14]</span> 4,874 JSONs actualizados ✓',
      '<span class="dt-ok">[09:00:15]</span> Upload GCS completado ✓',
    ]);

    case 4: return DEMOS.terminal('agente_accesorios.py',[
      '<span class="dt-prompt">$</span> python3 agente_accesorios.py',
      '<span class="dt-ok">[08:15:01]</span> Cargando 9 categorías de accesorios...',
      '<span class="dt-ok">[08:15:02]</span> Equipos detectados: 1,243 ✓',
      '<span class="dt-ok">[08:15:03]</span> <span class="dt-sku">MAE-LAP-001</span>: Teclado+Mochila+Hub... ✓',
      '<span class="dt-ok">[08:15:04]</span> <span class="dt-sku">MAE-AIO-003</span>: Mouse+Regulador+Audio... ✓',
      '<span class="dt-ok">[08:15:05]</span> Validación Excel: OK ✓',
      '<span class="dt-ok">[08:15:12]</span> 1,243 JSONs generados ✓',
      '<span class="dt-ok">[08:15:14]</span> Sync GCS completado ✓',
    ]);

    case 5: return DEMOS.textgen('MAE-LAP-001','HP','HP Laptop 15 AMD Ryzen 5 8GB RAM 512GB SSD Windows 11 — Ideal para trabajo y estudio',95);

    case 6: return DEMOS.dashboard('Dashboard Google Ads 2023-2025',
      [{label:'Inversión Total',val:'$2.4M',delta:'↑ 2023-2025'},{label:'ROAS',val:'4.2x',delta:'↑ +0.8 vs ant'},{label:'Conversiones',val:'18,432',delta:'↑ +12%'}],
      [{h:55,c:'#6366f1'},{h:72,c:'#8b5cf6'},{h:45,c:'#06b6d4'},{h:88,c:'#10b981'},{h:63,c:'#f59e0b'},{h:78,c:'#6366f1'},{h:51,c:'#8b5cf6'},{h:91,c:'#06b6d4'},{h:66,c:'#10b981'},{h:44,c:'#f59e0b'},{h:83,c:'#6366f1'},{h:70,c:'#8b5cf6'}]);

    case 7: return DEMOS.consola('Estado de Cuenta · Marketplace',
      ['📄 Estado Cuenta','💰 Ventas','↩ Devoluciones','📊 Resumen'],
      [{label:'Saldo disponible',val:'$48,320 MXN',sub:'↑ Actualizado hoy'},{label:'Ventas del mes',val:'142 órdenes',sub:'↑ +18% vs mes ant'},{label:'Retenciones',val:'$2,140 MXN',sub:'Comisiones ML'}]);

    case 8: return DEMOS.table('Price2Spy — Reporte Competencia',
      [COLS.sku,COLS.prod,COLS.precio,COLS.comp,COLS.dif],[
      ['MAE-LAP-001','HP Laptop 15','$12,999','$13,450','-3.4%'],
      ['DEL-DES-001','Dell OptiPlex','$18,500','$17,900','+3.2%'],
      ['LEN-NOT-003','Lenovo IdeaPad','$9,999','$10,200','-2.0%'],
      ['ASU-LAP-007','ASUS VivoBook','$11,499','$11,999','-4.2%'],
      ['ACE-CHR-002','Acer Chromebook','$7,299','$7,500','-2.7%'],
    ]);

    case 9: return DEMOS.imagegrid('Icecat Image Downloader — 4,874 SKUs','3,241 / 4,874',
      ['MAE-LAP-001','HP-DES-002','LEN-003','DEL-004','ASU-005','ACE-006','MSI-007','TOS-008']);

    case 10: return DEMOS.imagegrid('Plataformas Web — Imágenes','1,892 / 2,400',
      ['CP-LAP-001','CP-MON-002','CP-MOU-003','CP-KEY-004','CP-HUB-005','CP-CAM-006','CP-AUD-007','CP-SSD-008']);

    case 11: return DEMOS.textgen('MAE-LAP-001','HP','Generando ángulo 3/4 izquierdo... Laptop blanca sobre fondo neutro con pantalla encendida mostrando escritorio de Windows...',60);

    case 12: return DEMOS.table('CRM B2B — Clientes Activos',
      [COLS.prod,COLS.precio,{label:'Últ. Compra',w:'2fr',cls:'muted'},{label:'Riesgo',w:'1.5fr',cls:''}],[
      ['Grupo Empresarial SA','$245,000','hace 8 días','<span class="tbl-badge live">Bajo</span>'],
      ['Tecnología CDMX','$89,500','hace 23 días','<span class="tbl-badge warn">Medio</span>'],
      ['Distribuidora Norte','$312,000','hace 3 días','<span class="tbl-badge live">Bajo</span>'],
      ['Comercial Bajío','$67,200','hace 45 días','<span class="tbl-badge warn">Alto</span>'],
    ]);

    case 13: return DEMOS.form('SocialHub · Nueva Publicación',[
      {label:'Plataformas',val:'✓ Instagram  ✓ Facebook  ✓ LinkedIn',active:false},
      {label:'Mensaje',val:'¡Nuevas laptops HP disponibles! 🚀',active:true},
      {label:'Imagen',val:'producto_MAE-LAP-001.jpg',active:false},
      {label:'Programar para',val:'Hoy 18:00 hrs',active:false},
    ]);

    case 14: return DEMOS.dashboard('Dashboard Ventas — Mayo 2026',
      [{label:'Ventas hoy',val:'$124,500',delta:'↑ +8.2%'},{label:'Órdenes',val:'342',delta:'↑ +24 vs ayer'},{label:'Ticket promedio',val:'$3,640',delta:'↑ +$120'}],
      [{h:60,c:'#6366f1'},{h:45,c:'#8b5cf6'},{h:80,c:'#06b6d4'},{h:55,c:'#10b981'},{h:92,c:'#f59e0b'},{h:68,c:'#6366f1'},{h:74,c:'#8b5cf6'},{h:50,c:'#06b6d4'},{h:85,c:'#10b981'},{h:70,c:'#f59e0b'}]);

    case 15: return DEMOS.table('PayPal Analytics — Transacciones',
      [COLS.prod,COLS.precio,{label:'Fecha',w:'2fr',cls:'muted'},{label:'Estado',w:'1.5fr',cls:''}],[
      ['Pago Orden #4821','$3,299.00','14 May 10:32','<span class="tbl-badge live">Completado</span>'],
      ['Pago Orden #4820','$1,899.00','14 May 09:18','<span class="tbl-badge live">Completado</span>'],
      ['Pago Orden #4819','$8,450.00','13 May 17:44','<span class="tbl-badge live">Completado</span>'],
      ['Reembolso #4801','$2,100.00','13 May 11:20','<span class="tbl-badge warn">Reembolsado</span>'],
    ]);

    case 16: return DEMOS.terminal('run_analisis.sh',[
      '<span class="dt-prompt">$</span> bash run_analisis.sh',
      '<span class="dt-ok">[07:00:01]</span> Cargando datos ERP...',
      '<span class="dt-ok">[07:00:03]</span> 2,847 órdenes del mes ✓',
      '<span class="dt-ok">[07:00:04]</span> Calculando ventas por categoría...',
      '<span class="dt-ok">[07:00:06]</span> Top: Laptops $1.2M | AIO $890K',
      '<span class="dt-ok">[07:00:08]</span> Generando reporte Excel... ✓',
      '<span class="dt-ok">[07:00:10]</span> Reporte guardado: reporte_140526.xlsx',
      '<span class="dt-ok">[07:00:10]</span> Análisis completado ✓',
    ]);

    case 17: return DEMOS.imagegrid('Catálogo PDF — Generando páginas','12 / 48 páginas',
      ['Pág 01','Pág 02','Pág 03','Pág 04','Pág 05','Pág 06','Pág 07','Pág 08']);

    case 18: return DEMOS.table('Sistema Documentación — Políticas',
      [{label:'Código',w:'1.5fr',cls:'mono'},{label:'Proceso',w:'3fr',cls:''},{label:'Estado',w:'1.5fr',cls:''}],[
      ['POL-001','Liberación de Pedidos','<span class="tbl-badge live">Activo</span>'],
      ['POL-002','Autorización de Crédito','<span class="tbl-badge live">Activo</span>'],
      ['POL-003','Devoluciones y Garantías','<span class="tbl-badge warn">En revisión</span>'],
      ['POL-004','Control de Inventario','<span class="tbl-badge live">Activo</span>'],
      ['POL-005','Nómina y RRHH','<span class="tbl-badge warn">Pendiente</span>'],
    ]);

    case 19: return DEMOS.form('Cotizador B2B — Nueva Cotización',[
      {label:'Cliente',val:'Grupo Empresarial SA de CV',active:false},
      {label:'Producto',val:'HP Laptop 15 — MAE-LAP-001 × 5',active:true},
      {label:'Descuento',val:'8% — Precio final: $59,995 MXN',active:false},
      {label:'Vigencia',val:'15 días naturales',active:false},
    ]);

    case 20: return DEMOS.scraper('marketplace-platform/laptops',
      [{k:'Producto:',v:'HP Laptop 15 AMD Ryzen 5'},{k:'Precio:',v:'$13,450.00 MXN'},{k:'Stock:',v:'En stock (12 und)'},{k:'Rating:',v:'4.3 ★ (892 reseñas)'},{k:'Vendedor:',v:'Marketplace Platform'},{k:'SKU ref:',v:'MAE-LAP-001'}]);

    case 21: return DEMOS.table('Resurtidos — Sugerencias de Compra',
      [COLS.sku,COLS.prod,COLS.stock,COLS.dias,COLS.sug],[
      ['MAE-LAP-001','HP Laptop 15','3 uds','4 días','20 uds'],
      ['DEL-DES-001','Dell OptiPlex','1 ud','2 días','15 uds'],
      ['LEN-NOT-003','Lenovo IdeaPad','8 uds','11 días','10 uds'],
      ['MSI-LAP-007','MSI Gaming GF63','0 uds','0 días','8 uds'],
    ]);

    case 22: return DEMOS.dashboard('Analizador de Márgenes — Mayo 2026',
      [{label:'Margen promedio',val:'18.4%',delta:'↑ +1.2% vs mes ant'},{label:'SKUs neg.',val:'23',delta:'↓ -5 vs sem ant'},{label:'Mejor margen',val:'42.1%',delta:'Accesorios'}],
      [{h:32,c:'#6366f1'},{h:18,c:'#ef4444'},{h:42,c:'#10b981'},{h:28,c:'#f59e0b'},{h:38,c:'#8b5cf6'},{h:15,c:'#ef4444'},{h:45,c:'#10b981'},{h:22,c:'#6366f1'},{h:36,c:'#f59e0b'},{h:41,c:'#06b6d4'}]);

    default: return '<div class="demo-win demo-terminal"><div class="win-bar"><span class="win-dot r"></span><span class="win-dot y"></span><span class="win-dot g"></span></div></div>';
  }
}

// ===== ANIMATION LOOP =====
// After DOM renders, start all .dt-line, .tbl-row etc. by adding 'running' class
// Every 30s restart by removing+re-adding the class
function startDemoAnimations(container) {
  const els = container.querySelectorAll('.dt-line, .tbl-row, .db-kpi-val, .db-bar2, .tg-btn, .tg-prog-fill, .ig2-prog-fill, .cs2-title, .cs2-card, .fm-submit, .sc-row, .ig2-cell');
  els.forEach(el => {
    el.classList.remove('running');
    void el.offsetWidth; // force reflow
    el.classList.add('running');
  });
  // Also trigger text generation typing
  const tgTxt = container.querySelector('[id^="tg-txt-"]');
  if (tgTxt) startTyping(tgTxt);
}

function startTyping(el) {
  const texts = [
    'HP Laptop 15 AMD Ryzen 5 5500U 8GB RAM 512GB SSD Windows 11 Home — Laptop ideal para trabajo, estudio y entretenimiento'
  ];
  const txt = texts[0];
  el.innerHTML = '';
  let i = 0;
  const delay = 800;
  const speed = 35;
  setTimeout(() => {
    const timer = setInterval(() => {
      if (i < txt.length) {
        el.innerHTML = txt.slice(0, ++i) + '<span class="tg-cursor-inline"></span>';
      } else {
        clearInterval(timer);
      }
    }, speed);
  }, delay);
}

function initAllDemos() {
  document.querySelectorAll('.card-preview, .modal-preview').forEach(el => {
    startDemoAnimations(el);
  });
}

// Auto-restart every 30s
setInterval(initAllDemos, 30000);
window.addEventListener('DOMContentLoaded', () => setTimeout(initAllDemos, 100));
