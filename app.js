// ===== DATA =====
const PROJECTS = [
  {
    id: 1,
    icon: "🏛️",
    title: "Consola Central",
    category: "consola",
    categoryLabel: "Plataforma Central",
    desc: "Hub centralizado con autenticación JWT Nivel 4, gestión de sesiones server-side y sistema de módulos embebidos para toda la operación de pedidos.com.",
    longDesc: "La Consola Central es la plataforma backbone de toda la infraestructura digital de pedidos.com. Implementa un sistema de autenticación de Nivel 4 con JWT + sesiones activas en base de datos, sendBeacon para invalidación al cerrar el navegador, y un patrón de módulos embebidos que permite integrar nuevas herramientas sin comprometer la seguridad.",
    tags: ["FastAPI", "SQLite", "JWT", "Jinja2", "Python"],
    stack: ["FastAPI", "SQLite", "JWT Auth", "Jinja2", "Session Management", "sendBeacon API"],
    status: "live",
    impact: "Base de toda la infraestructura. Más de 8 módulos integrados con seguridad uniforme Nivel 4.",
    date: "Abr 2026",
    color: "#6366f1", preview: "consola"
  },
  {
    id: 2,
    icon: "🤖",
    title: "Agente Similares",
    category: "automatizacion",
    categoryLabel: "Automatización",
    desc: "Pipeline diario automatizado que genera JSONs de productos similares para el PDP. Sincroniza metadatos y stock desde el datafeed XML de Google Shopping.",
    longDesc: "El Agente de Similares consume el datafeed XML de Google Shopping de pedidos.com, calcula similitud por categoría, precio y marca usando embeddings, y genera JSONs individuales por SKU. Se ejecuta a las 11:30 AM vía macOS launchd y sincroniza automáticamente a Google Cloud Storage.",
    tags: ["Python", "XML", "GCS", "launchd", "Embeddings"],
    stack: ["Python 3.11", "XML Parsing", "Google Cloud Storage", "macOS launchd", "JSON Generation"],
    status: "live",
    impact: "Cubre el 100% del catálogo activo. Pipeline autónomo diario sin intervención manual.",
    date: "May 2026",
    color: "#8b5cf6", preview: "pipeline"
  },
  {
    id: 3,
    icon: "🔗",
    title: "Agente Relacionados",
    category: "automatizacion",
    categoryLabel: "Automatización",
    desc: "Motor de recomendaciones de productos relacionados con regla estricta de 1-representante-por-categoría para garantizar diversidad en las sugerencias.",
    longDesc: "Resuelve el problema de saturación de categorías (ej: imbalance laptop/mouse) implementando una regla de 1 producto máximo por categoría. El pipeline corre a las 9:00 AM, descarga el datafeed más reciente, refresca metadata (precio, URL), reemplaza SKUs inactivos y genera JSONs para ítems nuevos.",
    tags: ["Python", "XML", "GCS", "launchd", "Recomendaciones"],
    stack: ["Python 3.11", "XML Parsing", "Category Rules Engine", "Google Cloud Storage", "macOS launchd"],
    status: "live",
    impact: "Diversidad de sugerencias mejorada. Logs Excel para validación manual antes de distribución.",
    date: "May 2026",
    color: "#06b6d4", preview: "pipeline"
  },
  {
    id: 4,
    icon: "🎒",
    title: "Agente Accesorios",
    category: "automatizacion",
    categoryLabel: "Automatización",
    desc: "Genera un bucket de 6 accesorios para cada equipo de cómputo clasificados en 9 categorías fijas: teclado, mochila, regulador, audio, hub, mousepad, soporte, candado, office.",
    longDesc: "El motor clasifica accesorios en 9 categorías con keywords negativas para evitar falsos positivos (no-breaks, RAMs, monitores no se clasifican como accesorios). Garantiza siempre un mix diverso de categorías. Incluye validación Excel antes de generar JSONs. Pipeline delta diario vía launchd a las 8:15 AM.",
    tags: ["Python", "XML", "GCS", "launchd", "Clasificación"],
    stack: ["Python 3.11", "XML Parsing", "9-Category Classifier", "Negative Keywords Filter", "Google Cloud Storage"],
    status: "live",
    impact: "Accesorios relevantes y diversificados para cada equipo. Aumenta cross-selling en PDP.",
    date: "May 2026",
    color: "#10b981", preview: "pipeline"
  },
  {
    id: 5,
    icon: "✍️",
    title: "Generador SEO Títulos",
    category: "ia",
    categoryLabel: "Inteligencia Artificial",
    desc: "Generación masiva de títulos SEO con Gemini AI. Interfaz de carrusel para revisión en tiempo real con flujo de aprobación o regeneración por SKU.",
    longDesc: "Implementa un prompt de Gemini reingeniado para títulos de alta conversión sin símbolos ni alucinaciones. Reemplaza el flujo de pausa-y-aprueba con un stream asíncrono tipo carrusel. Controles por SKU para Aprobar o Rechazar/Regenerar. Procesamiento del datafeed XML en backend containerizado.",
    tags: ["Python", "Gemini API", "FastAPI", "SSE", "SEO"],
    stack: ["Gemini API", "Python", "FastAPI", "Server-Sent Events", "Docker", "XML Processing"],
    status: "live",
    impact: "Generación de títulos SEO en alta velocidad con QA en tiempo real para todo el catálogo.",
    date: "Abr 2026",
    color: "#f59e0b", preview: "ai"
  },
  {
    id: 6,
    icon: "📊",
    title: "Dashboard Google Ads",
    category: "datos",
    categoryLabel: "Datos & Reportes",
    desc: "Dashboard analítico con datos históricos ERP/POS 2023-2025. Muestra cobertura histórica, fechas de actualización y alertas de datos faltantes.",
    longDesc: "Rediseño completo del sidebar y banner de estado para mostrar la cobertura histórica exacta. Cards visuales que indican frescura de datos por fuente (ERP, POS, Clientes). Normalización IVA. Alertas cuando faltan datos mensuales. Guidance de carga para el equipo.",
    tags: ["Python", "Dashboard", "ERP", "POS", "Analytics"],
    stack: ["Python", "Streamlit/FastAPI", "SQLite", "Excel Integration", "Data Visualization"],
    status: "live",
    impact: "Visibilidad total de históricos 2023-2025 con indicadores de calidad de datos en tiempo real.",
    date: "Abr 2026",
    color: "#ef4444", preview: "dashboard"
  },
  {
    id: 7,
    icon: "📄",
    title: "Estado de Cuenta ML",
    category: "consola",
    categoryLabel: "Consola Central",
    desc: "Sistema de estado de cuenta para Plataformas de Marketplace integrado en Consola Central con documentación técnica estándar de referencia para el equipo.",
    longDesc: "Módulo que procesa y presenta estados de cuenta de Plataformas de Marketplace. Se convirtió en el estándar de documentación técnica para todos los proyectos posteriores (el @consola-seguridad pattern). Incluye documentación completa en Markdown con arquitectura, endpoints y guías de integración.",
    tags: ["Python", "FastAPI", "Plataformas Marketplace", "Documentación"],
    stack: ["Python", "FastAPI", "Jinja2", "Marketplace API", "Markdown Docs"],
    status: "live",
    impact: "Estándar de documentación técnica adoptado para todos los módulos de Consola Central.",
    date: "May 2026",
    color: "#6366f1", preview: "consola"
  },
  {
    id: 8,
    icon: "💰",
    title: "Price2Spy Reporter",
    category: "datos",
    categoryLabel: "Datos & Reportes",
    desc: "Motor de reportes de precios de competencia con lookups de inventario (Kardex), marca (Master) y responsable. Genera Excel con datos cruzados completos.",
    longDesc: "Extrae y cruza datos de Price2Spy con el inventario interno (Kardex) y datos maestros de productos. El motor de lookup safe_lookup maneja columnas y claves con robustez. Genera reportes Excel con stock, marca y responsable por SKU competido.",
    tags: ["Python", "Excel", "Price2Spy", "openpyxl", "Kardex"],
    stack: ["Python", "openpyxl", "Price2Spy API", "Excel Automation", "Data Lookup Engine"],
    status: "live",
    impact: "Inteligencia competitiva automatizada con visibilidad de inventario y responsables por SKU.",
    date: "Abr 2026",
    color: "#8b5cf6", preview: "scraper"
  },
  {
    id: 9,
    icon: "🖼️",
    title: "Icecat Image Downloader",
    category: "imagenes",
    categoryLabel: "Imágenes",
    desc: "Pipeline de descarga masiva de imágenes (4,874 SKUs) vía Full Icecat API con estrategia cascada de 4 búsquedas: GTIN, MPN variantes y título.",
    longDesc: "Migrado a Full Icecat (suscripción paga) para máxima cobertura. Implementa modo all-in-one que busca, verifica y descarga en una sola traversal. 4 estrategias de búsqueda en cascada para resolver SKUs sin match. Tracking incremental de progreso en CSV para re-runs robustos.",
    tags: ["Python", "Icecat API", "async", "CSV", "Imágenes"],
    stack: ["Python", "Full Icecat API", "Async HTTP", "CSV Progress Tracking", "4-Strategy Search"],
    status: "live",
    impact: "600-700 productos enriquecidos con imágenes de alta resolución (400px+) del catálogo de 4,874 SKUs.",
    date: "May 2026",
    color: "#06b6d4", preview: "images"
  },
  {
    id: 10,
    icon: "🕷️",
    title: "Plataformas Web Scraper",
    category: "imagenes",
    categoryLabel: "Imágenes",
    desc: "Extracción masiva de imágenes desde sitemaps de plataformas web. Parsea image:loc tags, mapea a CP-keys y descarga en múltiples resoluciones (S/M/L).",
    longDesc: "Parsea sitemaps de plataformas web para obtener URLs verificadas de imágenes desde tags image:loc. Mapea URLs de producto a nombres de archivo CP-prefix. Genera catálogo Excel con hipervínculos a assets. Descargador masivo multi-threaded por claves CP en formatos S/M/L.",
    tags: ["Python", "Scraping", "Sitemaps", "Multi-thread", "Imágenes"],
    stack: ["Python", "XML Sitemap Parsing", "Multi-threading", "openpyxl", "Image Download"],
    status: "live",
    impact: "Inventario masivo de imágenes CP mapeado y disponible en 3 resoluciones para enriquecimiento de catálogo.",
    date: "May 2026",
    color: "#10b981", preview: "images"
  },
  {
    id: 11,
    icon: "🎨",
    title: "Imagen 3 Generator",
    category: "ia",
    categoryLabel: "Inteligencia Artificial",
    desc: "Genera 5 ángulos de producto (3/4 izq, 3/4 der, top-down, flat-lay, macro) con Gemini Vision + Imagen 3 en fondos blancos consistentes.",
    longDesc: "Pipeline que usa Gemini Vision para analizar la imagen del producto y extraer especificaciones visuales detalladas. Con ese análisis genera prompts precisos para Imagen 3, produciendo 5 ángulos específicos en fondos blancos estilo e-commerce. Incluye fallback de API keys y detección de modelos disponibles.",
    tags: ["Python", "Gemini API", "Imagen 3", "Computer Vision", "E-commerce"],
    stack: ["Gemini Vision API", "Imagen 3", "Python", "API Key Fallback", "Prompt Engineering"],
    status: "dev",
    impact: "Fotografía de producto de 5 ángulos generada por IA para los 4,874 SKUs del catálogo.",
    date: "May 2026",
    color: "#f59e0b", preview: "ai"
  },
  {
    id: 12,
    icon: "👥",
    title: "CRM B2B",
    category: "consola",
    categoryLabel: "Consola Central",
    desc: "CRM con triple seguridad (JWT + DB session + PIN), análisis de churn con Gemini y sugerencias de compra basadas en frecuencia histórica de ventas.",
    longDesc: "Ingesta datos de Masters 2023-2026, Rentabilidad y Clientes nuevos a SQLite dedicado. Seguridad de 3 capas: JWT de Consola, validación de sesión en DB, y PIN de sesión. Motor de inteligencia con Gemini que analiza tendencias, riesgo de churn y sugerencias de compra por cliente.",
    tags: ["FastAPI", "SQLite", "Gemini API", "CRM", "PIN Auth"],
    stack: ["FastAPI", "SQLite", "Gemini API", "Triple Auth System", "Excel Import", "Jinja2"],
    status: "dev",
    impact: "Inteligencia de ventas B2B con detección de churn y recomendaciones personalizadas por cliente.",
    date: "May 2026",
    color: "#ef4444", preview: "ai"
  },
  {
    id: 13,
    icon: "📱",
    title: "SocialHub",
    category: "consola",
    categoryLabel: "Consola Central",
    desc: "Gestor de redes sociales con IA para publicación centralizada en Facebook, Instagram, LinkedIn, X y TikTok integrado en Consola Central.",
    longDesc: "Plataforma de gestión de redes sociales con IA para automatizar la publicación multicanal. Propuesta técnica completa con módulos, stack tecnológico, esquemas de base de datos y limitaciones de API. Roadmap de desarrollo en 3 fases (Phase 1-3). Integrado como módulo de Consola Central.",
    tags: ["FastAPI", "Social APIs", "Gemini AI", "Multi-platform", "Scheduling"],
    stack: ["FastAPI", "Facebook Graph API", "Instagram API", "LinkedIn API", "X API", "TikTok API", "Gemini AI"],
    status: "dev",
    impact: "Publicación automatizada y centralizada en 5 plataformas con generación de contenido IA.",
    date: "May 2026",
    color: "#8b5cf6", preview: "ai"
  },
  {
    id: 14,
    icon: "📈",
    title: "Dashboard Ventas",
    category: "consola",
    categoryLabel: "Consola Central",
    desc: "Módulo de análisis de ventas con carga de Excel, seguridad Nivel 4 completa, integrado en Consola Central con JWT y sendBeacon.",
    longDesc: "Wrapping del HTML/JS de Dashboard Ventas en un módulo FastAPI dentro de Consola Central. Implementa Nivel 4 completo: JWT, validación sesiones_activas y sendBeacon en pagehide. Registrado en database.py y main.py para acceso por roles. Proxy de backend para archivos Excel.",
    tags: ["FastAPI", "JWT", "Excel", "Dashboard", "Nivel 4"],
    stack: ["FastAPI", "JWT Authentication", "SQLite Sessions", "sendBeacon", "Role-Based Access"],
    status: "live",
    impact: "Dashboard de ventas con seguridad enterprise integrado al ecosistema de Consola Central.",
    date: "May 2026",
    color: "#6366f1", preview: "dashboard"
  },
  {
    id: 15,
    icon: "💳",
    title: "PayPal Analytics Portal",
    category: "consola",
    categoryLabel: "Consola Central",
    desc: "Portal de análisis PayPal embebido en Consola Central con patrón de módulo FastAPI, JWT y migración de assets a directorios internos.",
    longDesc: "Integración del PayPal Analytics Portal siguiendo el patrón de módulo embebido. Implementa JWT + sesiones server-side. Assets migrados a directorios static internos. Registrado en database.py para acceso por roles. sendBeacon para invalidación de sesión garantizada.",
    tags: ["FastAPI", "PayPal", "JWT", "Analytics", "Nivel 4"],
    stack: ["FastAPI", "JWT", "PayPal Analytics", "SQLite", "sendBeacon", "Jinja2"],
    status: "live",
    impact: "Análisis de transacciones PayPal con control de acceso por roles dentro de la Consola Central.",
    date: "May 2026",
    color: "#06b6d4", preview: "consola"
  },
  {
    id: 16,
    icon: "⏰",
    title: "Analizador de Ventas",
    category: "automatizacion",
    categoryLabel: "Automatización",
    desc: "Reporte automatizado de ventas a las 7:00 AM vía macOS launchd con logs de ejecución y diagnóstico de fallos.",
    longDesc: "Script Python de análisis de ventas programado con launchd para ejecución a las 7:00 AM diariamente. Incluye configuración robusta de plist, verificación de paths y environment variables, sistema de logs para auditoría y diagnóstico de fallos de ejecución.",
    tags: ["Python", "launchd", "Reportes", "Automatización", "Logs"],
    stack: ["Python", "macOS launchd", "Shell Scripts", "Log Management", "Excel Reports"],
    status: "live",
    impact: "Reporte de ventas generado automáticamente cada mañana sin intervención del equipo.",
    date: "May 2026",
    color: "#10b981", preview: "pipeline"
  },
  {
    id: 17,
    icon: "📚",
    title: "Catálogo PDF Automático",
    category: "automatizacion",
    categoryLabel: "Automatización",
    desc: "Generador de catálogos PDF/HTML para marketing con imágenes del API de pedidos.com. Dockerizado para Linux con resolución de dependencias Chrome.",
    longDesc: "Containerización y despliegue de los motores de Catálogo y Mailing en Docker para Linux. Resuelve dependencias de Chrome/Lib y sincronización de timezone. Expone servicios en puertos 8094 y 8095. Recupera imágenes del API de pedidos.com para generación de PDFs/HTMLs de marketing.",
    tags: ["Python", "Docker", "Chrome", "PDF", "FastAPI"],
    stack: ["Python", "Docker", "Chrome Headless", "FastAPI", "WeasyPrint/Puppeteer", "pedidos.com API"],
    status: "live",
    impact: "Generación autónoma de catálogos para el equipo de marketing en producción.",
    date: "Abr 2026",
    color: "#f59e0b", preview: "images"
  },
  {
    id: 18,
    icon: "📋",
    title: "Sistema Documentación",
    category: "datos",
    categoryLabel: "Datos & Reportes",
    desc: "Digitalización de 548 políticas y procedimientos empresariales. Roadmap Q2-Q4 2026 para trasladar operación manual a módulos integrados.",
    longDesc: "Análisis exhaustivo de la Lista Maestra de Documentos de la empresa para identificar procesos candidatos a automatización, priorizados por impacto, frecuencia y ROI. Establece un roadmap de desarrollo por fases con el sistema de Liberación de Pedidos como prueba piloto.",
    tags: ["Documentación", "Automatización", "Roadmap", "FastAPI", "SQLite"],
    stack: ["FastAPI", "SQLite", "Markdown", "Process Analysis", "Roadmap Planning"],
    status: "dev",
    impact: "548 documentos mapeados con plan de digitalización y automatización progresiva hasta 2027.",
    date: "May 2026",
    color: "#ef4444", preview: "json"
  },
  {
    id: 19,
    icon: "💲",
    title: "Cotizador Empresarial",
    category: "consola",
    categoryLabel: "Consola Central",
    desc: "Sistema de cotización para clientes B2B integrado en Consola Central. Genera PDF de cotización con precios, descuentos, márgenes y datos del cliente.",
    longDesc: "Módulo de cotización empresarial que permite al equipo de ventas generar propuestas formales en PDF con lista de productos, precios con descuento, cálculo de márgenes y datos del cliente. Integrado con la base de clientes del CRM y con control de acceso por roles desde Consola Central.",
    tags: ["FastAPI", "PDF", "SQLite", "CRM", "Ventas B2B"],
    stack: ["FastAPI", "ReportLab", "SQLite", "Jinja2", "JWT", "RBAC"],
    status: "live",
    impact: "Cotizaciones profesionales en PDF generadas en segundos. Elimina el proceso manual de cotización.",
    date: "May 2026",
    color: "#06b6d4", preview: "consola"
  },
  {
    id: 20,
    icon: "🔍",
    title: "Web Scraper Plataformas",
    category: "datos",
    categoryLabel: "Datos & Reportes",
    desc: "Scraper multi-plataforma para extracción de precios, disponibilidad y specs de productos en marketplaces y tiendas en línea de la competencia.",
    longDesc: "Pipeline de scraping robusto que extrae datos de productos de múltiples plataformas de e-commerce. Maneja CAPTCHAs, rotación de headers y reintentos. Almacena histórico de precios en SQLite y genera alertas cuando hay variaciones significativas respecto al catálogo de pedidos.com.",
    tags: ["Python", "Scraping", "SQLite", "Multi-plataforma", "Precios"],
    stack: ["Python", "BeautifulSoup", "Playwright", "SQLite", "Header Rotation", "Retry Logic"],
    status: "live",
    impact: "Monitoreo de precios en tiempo real de la competencia para todo el catálogo activo.",
    date: "Abr 2026",
    color: "#8b5cf6", preview: "scraper"
  },
  {
    id: 21,
    icon: "📦",
    title: "Sistema de Resurtidos",
    category: "automatizacion",
    categoryLabel: "Automatización",
    desc: "Motor de sugerencias de resurtido basado en velocidad de venta, stock actual y días de cobertura. Genera órdenes de compra sugeridas por proveedor.",
    longDesc: "Analiza el histórico de ventas del ERP para calcular velocidad de rotación por SKU. Cruza con el stock actual del Kardex y calcula días de cobertura restantes. Genera reporte de resurtido priorizado por urgencia, agrupado por proveedor y con sugerencia de cantidad óptima de compra.",
    tags: ["Python", "ERP", "Kardex", "Excel", "Supply Chain"],
    stack: ["Python", "openpyxl", "SQLite", "ERP Integration", "Kardex Lookup", "Excel Reports"],
    status: "live",
    impact: "Reducción de quiebres de stock y optimización del capital de trabajo en inventario.",
    date: "Abr 2026",
    color: "#10b981", preview: "supply"
  },
  {
    id: 22,
    icon: "📐",
    title: "Analizador de Márgenes",
    category: "datos",
    categoryLabel: "Datos & Reportes",
    desc: "Dashboard de rentabilidad por SKU, categoría y proveedor. Cruza precio de venta, costo, flete e IVA para calcular margen real y margen objetivo.",
    longDesc: "Herramienta de análisis de rentabilidad que integra datos de costos del ERP con precios de venta actuales y costos de flete por proveedor. Calcula margen bruto y neto (incluyendo IVA y comisiones de plataforma). Identifica SKUs con margen negativo y genera alertas automáticas.",
    tags: ["Python", "Excel", "ERP", "Rentabilidad", "Dashboard"],
    stack: ["Python", "openpyxl", "FastAPI", "ERP Integration", "SQLite", "Data Visualization"],
    status: "live",
    impact: "Visibilidad total de rentabilidad por SKU. Identificación de productos con margen negativo.",
    date: "Abr 2026",
    color: "#f59e0b", preview: "dashboard"
  }
];

const TIMELINE = [
  { date: "Abr 2026 — Semana 1", title: "Consola Central & Seguridad Nivel 4", desc: "Fundación de la plataforma con JWT, sesiones server-side y patrón de módulos embebidos." },
  { date: "Abr 2026 — Semana 2", title: "SEO Títulos + Catálogo PDF", desc: "Generador de títulos con Gemini AI y carrusel de revisión. Dockerización de motores de catálogo." },
  { date: "Abr 2026 — Semana 3", title: "Google Ads Dashboard + Price2Spy", desc: "Visibilidad histórica 2023-2025 y reportes de competencia con lookups de inventario." },
  { date: "May 2026 — Semana 1", title: "Agentes Similares & Relacionados", desc: "Primeros pipelines diarios automáticos con launchd para el PDP." },
  { date: "May 2026 — Semana 2", title: "CRM B2B + Icecat + Plataformas Web", desc: "CRM con triple seguridad, enriquecimiento masivo de imágenes desde dos fuentes." },
  { date: "May 2026 — Semana 3", title: "Agente Accesorios + PayPal + Ventas", desc: "Bucket de accesorios con 9 categorías, portales de analytics integrados a Consola." },
  { date: "May 2026 — Semana 4", title: "SocialHub + Imagen 3 + Documentación", desc: "Gestor de redes sociales, generación de imágenes por IA y sistematización de 548 políticas." }
];

// ===== SKILLS / KNOWLEDGE =====
const SKILLS = [
  {
    icon: "🧠",
    title: "Agentes IA & Agent Manager",
    desc: "Diseño y orquestación de agentes IA con Antigravity. Creación de agentes especializados (catálogo, SEO, accesorios, relacionados) con contexto persistente y KnowledgeItems.",
    tags: ["Antigravity", "Agent Design", "Multi-Agent", "Context Management"]
  },
  {
    icon: "📚",
    title: "Knowledge Items (KI)",
    desc: "Sistema de gestión del conocimiento para persistir patrones, arquitecturas y decisiones técnicas entre conversaciones. Permite reutilización consistente de soluciones probadas.",
    tags: ["KI System", "Knowledge Management", "Context Persistence"]
  },
  {
    icon: "📝",
    title: "Documentación Técnica (MD)",
    desc: "Estándar de documentación Markdown para cada proyecto: arquitectura, endpoints, diagramas de flujo, guías de integración y decisiones de diseño. Template basado en Estado de Cuenta ML.",
    tags: ["Markdown", "Technical Docs", "Architecture Diagrams", "API Docs"]
  },
  {
    icon: "🏗️",
    title: "Estructuras de Proyectos",
    desc: "Patrones de organización de carpetas para FastAPI, módulos de Consola Central, scripts de automatización y pipelines de datos. Separación clara de responsabilidades.",
    tags: ["Project Structure", "FastAPI Patterns", "Module Organization"]
  },
  {
    icon: "🔑",
    title: "Conectividad a API Keys",
    desc: "Gestión segura de credenciales para Gemini API, Google Cloud, Social APIs, Price2Spy, Icecat y pedidos.com API. Variables de entorno, fallback chains y rotación de keys.",
    tags: ["API Keys", "Environment Variables", "Gemini API", "GCP", "Security"]
  },
  {
    icon: "🐳",
    title: "Dockerización",
    desc: "Containerización de aplicaciones FastAPI, Chrome headless y servicios Python para despliegue en Linux (servidor de producción). Resolución de dependencias del sistema, puertos y timezone.",
    tags: ["Docker", "Dockerfile", "Docker Compose", "Linux Deploy", "Chrome Headless"]
  },
  {
    icon: "⏱️",
    title: "Automatización macOS",
    desc: "Pipelines autónomos con macOS launchd: plists de configuración, Full Disk Access, rutas de Python, manejo de logs y monitoreo de ejecución. 6+ pipelines diarios en producción.",
    tags: ["macOS launchd", "plist", "Shell Scripts", "Cron Jobs", "Log Monitoring"]
  },
  {
    icon: "🎨",
    title: "Estilos CSS Avanzados",
    desc: "Diseño UI premium con CSS: glassmorphism, dark mode, animaciones con @keyframes, variables CSS, responsive design, carruseles y efectos hover. Sin dependencias externas.",
    tags: ["CSS Variables", "Glassmorphism", "Animations", "Dark Mode", "Responsive"]
  },
  {
    icon: "🔎",
    title: "BM25 & Motores Semánticos",
    desc: "Implementación de búsqueda léxica BM25 y búsqueda semántica con embeddings de Gemini. Motor híbrido para recomendaciones de productos similares con scoring combinado.",
    tags: ["BM25", "Semantic Search", "Embeddings", "Gemini API", "Vector Similarity"]
  },
  {
    icon: "🚀",
    title: "Despliegue al Servidor",
    desc: "Deploy de aplicaciones FastAPI y Streamlit al servidor de producción. Configuración de puertos, firewall, nginx reverse proxy y persistencia de servicios.",
    tags: ["Production Deploy", "FastAPI", "nginx", "Port Management", "Linux Server"]
  },
  {
    icon: "☁️",
    title: "Google Cloud Storage",
    desc: "Sincronización automática de JSONs y assets a buckets GCS (gs://pedidos-ecom-bancofotos-prd/). Permisos, autenticación con service accounts y pipelines de upload diario.",
    tags: ["GCS", "Google Cloud", "Buckets", "Service Accounts", "gsutil"]
  },
  {
    icon: "🔐",
    title: "Seguridad Nivel 4",
    desc: "Patrón completo: JWT + sesiones_activas en SQLite + sendBeacon en pagehide. Invalidación server-side garantizada al cerrar el navegador. Estándar para todos los módulos.",
    tags: ["JWT", "Session Management", "sendBeacon", "Role-Based Access", "Security"]
  },
  {
    icon: "🎵",
    title: "Vibe Coding",
    desc: "Desarrollo acelerado co-piloteado con IA (Antigravity/Gemini). Iterar rápido entre idea y sistema funcional, delegando la implementación técnica mientras se mantiene el control del diseño y los requisitos de negocio.",
    tags: ["AI-Assisted Dev", "Antigravity", "Rapid Prototyping", "Co-piloting"]
  },
  {
    icon: "✍️",
    title: "Prompt Engineering",
    desc: "Diseño de prompts efectivos para generación de contenido SEO, análisis de imágenes con Gemini Vision, clasificación de productos y extracción de atributos del catálogo. Iteración sistemática de prompts.",
    tags: ["Gemini API", "SEO Generation", "Vision Analysis", "Content Prompts"]
  },
  {
    icon: "🕷️",
    title: "Web Scraping",
    desc: "Extracción de datos de marketplaces y plataformas web con Python. Manejo de CAPTCHAs, rotación de headers, Playwright para JS dinámico, BeautifulSoup para HTML estático y parseo de sitemaps XML.",
    tags: ["BeautifulSoup", "Playwright", "Requests", "Header Rotation", "XML Parsing"]
  },
  {
    icon: "📄",
    title: "Generación de PDF",
    desc: "Producción automática de PDFs profesionales: catálogos de productos con imágenes, cotizaciones B2B y reportes ejecutivos con ReportLab y WeasyPrint. Layouts multi-columna con datos dinámicos.",
    tags: ["ReportLab", "WeasyPrint", "PDF Automation", "Jinja2 Templates"]
  },
  {
    icon: "📡",
    title: "Procesamiento de Datafeed XML",
    desc: "Ingesta, parseo y enriquecimiento del datafeed XML diario de Google Shopping (4,874 SKUs). Extracción de atributos, normalización de precios, detección de cambios delta y cruce con otras fuentes.",
    tags: ["XML Parsing", "Google Shopping Feed", "Delta Detection", "Data Enrichment"]
  },
  {
    icon: "⚙️",
    title: "Python Multi-threading",
    desc: "Procesamiento paralelo para descarga masiva de imágenes, scraping concurrente y pipelines de alta velocidad. ThreadPoolExecutor, semáforos y control de rate limiting para APIs con cuota.",
    tags: ["ThreadPoolExecutor", "Concurrency", "Rate Limiting", "Batch Processing"]
  }
];

const TECH = [
  { icon: "🐍", name: "Python", count: "15 proyectos", pct: 83 },
  { icon: "⚡", name: "FastAPI", count: "10 proyectos", pct: 56 },
  { icon: "🤖", name: "Gemini AI", count: "6 proyectos", pct: 33 },
  { icon: "☁️", name: "Google Cloud", count: "5 proyectos", pct: 28 },
  { icon: "⏱️", name: "macOS launchd", count: "6 proyectos", pct: 33 },
  { icon: "📦", name: "Docker", count: "3 proyectos", pct: 17 },
  { icon: "🗄️", name: "SQLite", count: "7 proyectos", pct: 39 },
  { icon: "📊", name: "Excel / openpyxl", count: "8 proyectos", pct: 44 },
];


// ===== RENDER PROJECTS =====
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  const sorted = [...PROJECTS].sort((a,b) => {
    if (a.status === b.status) return a.id - b.id;
    return a.status === 'live' ? -1 : 1;
  });
  sorted.forEach(p => {
    const show = filter === 'all' || p.category === filter;
    const card = document.createElement('div');
    card.className = 'project-card';
    if (!show) card.classList.add('hidden');
    card.innerHTML = `
      <div class="card-preview">${getProjectDemo(p)}</div>
      <div class="card-body">
        <div class="card-header">
          <div class="card-icon" style="background:${p.color}22;">${p.icon}</div>
          <span class="card-num">#${String(p.id).padStart(2,'0')}</span>
        </div>
        <div class="card-title">${p.title}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="card-footer">
          <div class="card-status status-${p.status}">
            <span class="status-dot"></span>
            ${p.status === 'live' ? 'En producción' : 'En desarrollo'}
          </div>
          <span class="card-arrow">→</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });
  setTimeout(() => initAllDemos(), 50);
}

// ===== FILTERS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// ===== THEME TOGGLE =====
function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('themeToggle');
  if (html.dataset.theme === 'dark') {
    html.dataset.theme = 'light';
    btn.textContent = '☀️';
  } else {
    html.dataset.theme = 'dark';
    btn.textContent = '🌙';
  }
}


function openModal(p) {
  const overlay = document.getElementById('modalOverlay');
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-preview">${getProjectDemo(p)}</div>
    <div class="modal-body">
      <div class="modal-icon">${p.icon}</div>
      <div class="modal-title">${p.title}</div>
      <div class="modal-category">${p.categoryLabel} · ${p.date}</div>
      <div class="modal-desc">${p.longDesc}</div>
      <div class="modal-section">
        <h4>Stack Tecnológico</h4>
        <div class="modal-stack-list">${p.stack.map(s => `<div class="stack-item">${s}</div>`).join('')}</div>
      </div>
      <div class="modal-section">
        <h4>Impacto</h4>
        <div class="modal-impact">✅ ${p.impact}</div>
      </div>
      <div class="modal-section">
        <h4>Tags</h4>
        <div class="modal-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => initAllDemos(), 50);
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


// ===== TECH GRID =====
function renderTech() {
  const grid = document.getElementById('techGrid');
  TECH.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tech-card';
    card.innerHTML = `
      <div class="tech-icon">${t.icon}</div>
      <div class="tech-name">${t.name}</div>
      <div class="tech-count">${t.count}</div>
      <div class="tech-bar-bg"><div class="tech-bar" style="width:0%" data-w="${t.pct}%"></div></div>
    `;
    grid.appendChild(card);
  });
  setTimeout(() => {
    document.querySelectorAll('.tech-bar').forEach(bar => {
      bar.style.width = bar.dataset.w;
    });
  }, 300);
}

// ===== SKILLS =====
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  SKILLS.forEach(s => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.innerHTML = `
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-title">${s.title}</div>
      <div class="skill-desc">${s.desc}</div>
      <div class="skill-tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}

// ===== PDF EXPORT =====
function generatePDF() {
  window.print();
}

// ===== HERO STACK CARD =====
const HERO_STACK = [
  { icon: '🐍', name: 'Python',          count: '15 proyectos', pct: 83, color: '#6366f1' },
  { icon: '⚡', name: 'FastAPI',          count: '10 proyectos', pct: 56, color: '#8b5cf6' },
  { icon: '🤖', name: 'Gemini AI',        count: '6 proyectos',  pct: 33, color: '#06b6d4' },
  { icon: '🗄️', name: 'SQLite',           count: '7 proyectos',  pct: 39, color: '#10b981' },
  { icon: '📊', name: 'Excel / openpyxl', count: '8 proyectos',  pct: 44, color: '#f59e0b' },
  { icon: '⏱️', name: 'macOS launchd',    count: '6 proyectos',  pct: 33, color: '#ef4444' },
  { icon: '☁️', name: 'Google Cloud',     count: '5 proyectos',  pct: 28, color: '#6366f1' },
  { icon: '🐳', name: 'Docker',           count: '3 proyectos',  pct: 17, color: '#8b5cf6' },
];
function renderHeroStack() {
  const container = document.getElementById('heroStackItems');
  if (!container) return;
  container.innerHTML = HERO_STACK.map(t => `
    <div class="hv-item">
      <span class="hv-icon">${t.icon}</span>
      <span class="hv-name">${t.name}</span>
      <span class="hv-count">${t.count}</span>
      <div class="hv-bar-wrap">
        <div class="hv-bar-fill" data-pct="${t.pct}" style="background:linear-gradient(90deg,${t.color},${t.color}99)"></div>
      </div>
    </div>
  `).join('');
  // Animate bars after paint
  setTimeout(() => {
    container.querySelectorAll('.hv-bar-fill').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 300);
}

// ===== INIT =====
renderProjects();
renderSkills();
renderHeroStack();
setTimeout(animateCounters, 500);

