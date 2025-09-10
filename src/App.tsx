import { useEffect, useMemo, useState, FC, SVGProps } from "react";

/**
 * Visualizer — Mapa de Stakeholders (Datum Redsoft)
 * Estilo: Apple x Warby Parker x Pepsi (limpio, audaz, micro-animaciones CSS)
 * - Dos capas: Decisores / Implementadores
 * - Sectores: Público / Privado (filtros)
 * - Tarjetas interactivas con insights (dolores, KPIs, mensajes clave)
 * - Exportar TXT (para anexar a talleres)
 *
 * ⚙️ Build Fix: "Cannot find namespace 'JSX'"
 * - Evitamos usar el tipo `JSX.Element` y tipamos íconos como `FC<SVGProps<SVGSVGElement>>`.
 * - Sin dependencias externas (ni framer-motion ni lucide-react) para compilar out-of-the-box.
 *
 * 🧪 Smoke tests (no UI): se ejecutan una vez y reportan a console.table
 *   - Unicidad de IDs
 *   - Perfiles por combinación (capa/sector)
 *   - Íconos renderizables como componentes
 *   - Campos mínimos presentes (responsabilidades, KPIs, mensajes)
 */

// =====================
// Iconos SVG locales (sin dependencias)
// =====================

type IconProps = SVGProps<SVGSVGElement>;

type IconComponent = FC<IconProps>;

const IconSparkles: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 2l1.8 4.2L18 8l-4.2 1.8L12 14l-1.8-4.2L6 8l4.2-1.8L12 2zM20 12l1 2.2L24 15l-2.2 1L20 18l-1-2.2L16 15l2.2-1L20 12zM4 12l.8 1.8L7 14l-1.8.8L4 16l-.8-1.2L2 14l1.2-.2L4 12z" />
  </svg>
);
const IconUsers: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M7 11a4 4 0 110-8 4 4 0 010 8zm10 0a4 4 0 110-8 4 4 0 010 8z" />
    <path d="M2 22a5 5 0 015-5h2a5 5 0 015 5v1H2v-1zm12 0a6 6 0 0112 0v1h-6" />
  </svg>
);
const IconShield: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 2l8 3v6c0 5-3.5 9.7-8 11-4.5-1.3-8-6-8-11V5l8-3z" />
  </svg>
);
const IconBrain: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M8 2a3 3 0 00-3 3v1A3 3 0 002 9a3 3 0 003 3v5a3 3 0 003 3 3 3 0 003-3V3a3 3 0 00-3-1zM16 2a3 3 0 013 3v1a3 3 0 013 3 3 3 0 01-3 3v5a3 3 0 01-3 3 3 3 0 01-3-3V3a3 3 0 013-1z" />
  </svg>
);
const IconCloud: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M6 19h11a4 4 0 000-8 6 6 0 10-11 4H6z" />
  </svg>
);
const IconServer: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <rect x="3" y="3" width="18" height="6" rx="1" />
    <rect x="3" y="15" width="18" height="6" rx="1" />
    <circle cx="7" cy="6" r="1" />
    <circle cx="7" cy="18" r="1" />
  </svg>
);
const IconBuilding: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M3 22V4l9-2 9 2v18h-6v-5H9v5H3zM9 9h2v2H9V9zm0 4h2v2H9v-2zm6-4h2v2h-2V9zm0 4h2v2h-2v-2z" />
  </svg>
);
const IconLandmark: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M3 10l9-7 9 7H3zm-1 2h20v2H2v-2zm2 4h2v4H4v-4zm4 0h2v4H8v-4zm4 0h2v4h-2v-4zm4 0h2v4h-2v-4z" />
  </svg>
);
const IconWorkflow: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM9 14h6v6H9v-6zM10 7h4v2h-4V7zM7 10h2v4H7v-4zm8 0h2v4h-2v-4z" />
  </svg>
);
const IconDatabase: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5m-16 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
  </svg>
);
const IconNetwork: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <circle cx="12" cy="5" r="3" />
    <circle cx="5" cy="19" r="3" />
    <circle cx="19" cy="19" r="3" />
    <path d="M12 8v6M12 14l-5 2M12 14l5 2" />
  </svg>
);
const IconFileDown: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
    <path d="M14 2v6h6" />
    <path d="M12 10v6m0 0l-3-3m3 3l3-3" />
  </svg>
);
const IconChevronLeft: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M15.5 5l-7 7 7 7" />
  </svg>
);
const IconChevronRight: IconComponent = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M8.5 5l7 7-7 7" />
  </svg>
);

// =====================
// Datos
// =====================

type Rol = {
  id: string;
  capa: "Decisor" | "Implementador";
  sector: "Público" | "Privado";
  titulo: string;
  icon: IconComponent;
  responsabilidades: string[];
  kpis: string[];
  dolores: string[];
  mensajes: string[];
};

const ROLES: readonly Rol[] = [
  // ===== DECISORES – Sector Público =====
  {
    id: "pub-min-ti",
    capa: "Decisor",
    sector: "Público",
    titulo: "Ministro/a – TI / Innovación Digital",
    icon: IconSparkles,
    responsabilidades: [
      "Define la estrategia de modernización y gobierno digital",
      "Aprueba inversiones en nube, ciberseguridad e interoperabilidad",
      "Coordina con unidades de gobierno digital y hacienda",
    ],
    kpis: [
      "Servicios digitales habilitados",
      "Cumplimiento normativo",
      "Seguridad/Disponibilidad",
    ],
    dolores: [
      "Riesgo reputacional por caídas",
      "Brecha de talento",
      "Presupuesto y compras públicas",
    ],
    mensajes: [
      "Modernización segura y escalable con multivendor líder (Oracle, Red Hat, Microsoft)",
      "Resultados visibles en 90 días: quick wins en trámites y analítica",
      "Gobernanza + transferencia de conocimiento para autonomía del Estado",
    ],
  },
  {
    id: "pub-min-hac",
    capa: "Decisor",
    sector: "Público",
    titulo: "Ministro/a – Hacienda / Finanzas",
    icon: IconLandmark,
    responsabilidades: [
      "Prioriza inversión basada en impacto fiscal y eficiencia",
      "Aprueba sistemas fiscales, data governance y analítica",
      "Exige ROI y continuidad operativa",
    ],
    kpis: [
      "Recaudo y control fiscal",
      "Eficiencia operativa",
      "Ahorro OPEX/Capex",
    ],
    dolores: [
      "Integración con legados",
      "Riesgos de seguridad",
      "Time-to-value",
    ],
    mensajes: [
      "Casos probados en haciendas/ministerios de la región",
      "Arquitecturas seguras, auditables y escalables",
      "Ruta financiera clara: TCO, ROI y quick wins presupuestales",
    ],
  },
  {
    id: "pub-unid-gob-digital",
    capa: "Decisor",
    sector: "Público",
    titulo: "Dirección de Gobierno Digital / Transformación",
    icon: IconWorkflow,
    responsabilidades: [
      "Diseña hoja de ruta de servicios y experiencia ciudadana",
      "Estandariza interoperabilidad y datos",
      "Orquesta vendors y entidades",
    ],
    kpis: [
      "Adopción ciudadana",
      "Interoperabilidad",
      "Satisfacción/NPS ciudadano",
    ],
    dolores: ["Fragmentación institucional", "Vendor lock-in", "Ciberamenazas"],
    mensajes: [
      "Multivendor orquestado: mejores componentes, cero lock-in",
      "Arquitecturas API-first + seguridad end-to-end",
      "Capacitación y handover para sostenibilidad",
    ],
  },
  // ===== DECISORES – Sector Privado =====
  {
    id: "priv-ceo",
    capa: "Decisor",
    sector: "Privado",
    titulo: "CEO",
    icon: IconBuilding,
    responsabilidades: [
      "Alinea tecnología con estrategia de negocio",
      "Aprueba inversiones y alianzas",
      "Exige crecimiento, eficiencia y resiliencia",
    ],
    kpis: ["Crecimiento ingresos", "Margen/EBITDA", "Riesgo operativo"],
    dolores: [
      "Time-to-market",
      "Complejidad multivendor",
      "Talento especializado",
    ],
    mensajes: [
      "Transformación digital con impacto medible en negocio",
      "Modelo regional probado: +300 clientes, 100+ certificaciones",
      "Gobernanza, riesgos y continuidad en una sola ruta",
    ],
  },
  {
    id: "priv-cio",
    capa: "Decisor",
    sector: "Privado",
    titulo: "CIO",
    icon: IconServer,
    responsabilidades: [
      "Define arquitectura y roadmap tecnológico",
      "Prioriza nube, seguridad, datos e interoperabilidad",
      "Gestiona vendors y presupuesto de TI",
    ],
    kpis: ["Disponibilidad", "Costo/TCO", "Velocidad de entrega"],
    dolores: ["Integración con legados", "Shadow IT", "Escasez de skills"],
    mensajes: [
      "Blueprint multicloud (Oracle, MS, Red Hat) con migración segura",
      "Automatización/DevOps para acelerar releases",
      "Monitoreo 24/7 y soporte regional SLA enterprise",
    ],
  },
  {
    id: "priv-cfo",
    capa: "Decisor",
    sector: "Privado",
    titulo: "CFO",
    icon: IconDatabase,
    responsabilidades: [
      "Evalúa ROI/TCO de inversiones tecnológicas",
      "Aprueba contratos y renovaciones de soporte",
      "Controla riesgos financieros y regulatorios",
    ],
    kpis: ["ROI/TCO", "Compliance", "Ahorro OPEX"],
    dolores: [
      "Visibilidad de costos",
      "Sobrecostos por lock-in",
      "Riesgos sancionatorios",
    ],
    mensajes: [
      "Ruta financiera clara: ROI, TCO, escenarios y sensibilidad",
      "Optimización de licencias y renovaciones (Oracle lead)",
      "Contratos por resultados y quick wins de ahorro",
    ],
  },
  {
    id: "priv-cdo",
    capa: "Decisor",
    sector: "Privado",
    titulo: "Chief Data Officer (CDO)",
    icon: IconNetwork,
    responsabilidades: [
      "Gobierna datos y analítica",
      "Prioriza casos de IA/ML de alto impacto",
      "Asegura calidad, seguridad y ética del dato",
    ],
    kpis: ["Calidad de datos", "Casos de IA en producción", "Tiempo a insight"],
    dolores: [
      "Silos de datos",
      "Herramientas dispersas",
      "Privacidad/regulación",
    ],
    mensajes: [
      "Data fabric + catálogo + seguridad unificados",
      "Casos de IA listos para producción (pilotos a escala)",
      "Métricas de negocio ligadas a analítica",
    ],
  },
  // ===== IMPLEMENTADORES – Sector Público =====
  {
    id: "pub-cio",
    capa: "Implementador",
    sector: "Público",
    titulo: "CIO / Director de Tecnología (Gobierno)",
    icon: IconUsers,
    responsabilidades: [
      "Orquesta proveedores y despliegues",
      "Gestiona interoperabilidad y cumplimiento",
      "Garantiza continuidad y soporte 24/7",
    ],
    kpis: ["SLA", "Interoperabilidad", "Incidentes críticos resueltos"],
    dolores: ["Compras públicas lentas", "Legados críticos", "Ciberamenazas"],
    mensajes: [
      "Plan de modernización por olas + PMO técnica",
      "Seguridad, monitoreo y respuesta coordinada",
      "Transferencia de conocimiento y manuales vivientes",
    ],
  },
  {
    id: "pub-ciso",
    capa: "Implementador",
    sector: "Público",
    titulo: "CISO / Seguridad de la Información (Gobierno)",
    icon: IconShield,
    responsabilidades: [
      "Define controles y arquitectura de seguridad",
      "Gestiona riesgos y respuesta a incidentes",
      "Audita cumplimiento y protección de datos",
    ],
    kpis: ["MTTD/MTTR", "Cumplimiento", "Vulnerabilidades mitigadas"],
    dolores: [
      "Superficie de ataque creciente",
      "Capacidad de monitoreo",
      "Skills especializados",
    ],
    mensajes: [
      "Arquitectura Zero Trust + SOC regional",
      "Hardening y continuidad para cargas críticas",
      "Pruebas de penetración y plan de mejora continuo",
    ],
  },
  // ===== IMPLEMENTADORES – Sector Privado =====
  {
    id: "priv-arq",
    capa: "Implementador",
    sector: "Privado",
    titulo: "Director de Arquitectura Empresarial",
    icon: IconBrain,
    responsabilidades: [
      "Define patrones de integración y estándares",
      "Selecciona tecnologías y orquesta vendors",
      "Evita lock-in y diseña para escalabilidad",
    ],
    kpis: [
      "Reutilización de componentes",
      "Costo de integración",
      "Disponibilidad",
    ],
    dolores: [
      "Heterogeneidad de plataformas",
      "Debt técnico",
      "Cambios frecuentes",
    ],
    mensajes: [
      "Blueprint componible (APIs, eventos, data mesh)",
      "Referencia multivendor validada en la región",
      "Observabilidad end-to-end y SRE",
    ],
  },
  {
    id: "priv-devops",
    capa: "Implementador",
    sector: "Privado",
    titulo: "Líder DevOps / Infra / SRE",
    icon: IconCloud,
    responsabilidades: [
      "Automatiza CI/CD y operaciones",
      "Gestiona infraestructura cloud/on-prem",
      "Optimiza performance, seguridad y costos",
    ],
    kpis: ["Frecuencia de despliegue", "Lead time", "Confiabilidad (SLO)"],
    dolores: ["Tooling disperso", "Entornos inestables", "Escalabilidad"],
    mensajes: [
      "Pipelines confiables y seguros (secrets, policies)",
      "Infra como código + contenedores (Red Hat OpenShift)",
      "FinOps: visibilidad y ahorro en multicloud",
    ],
  },
] as const;

const CAPAS = ["Decisor", "Implementador"] as const;
const SECTORES = ["Todos", "Público", "Privado"] as const;

// =====================
// Utilidades
// =====================

function classNames(...arr: Array<string | false | null | undefined>): string {
  return arr.filter(Boolean).join(" ");
}

function downloadTXT(filename: string, text: string): void {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

// =====================
// Tests internos (sin UI)
// =====================

function runSmokeTests() {
  const results: Array<{ name: string; pass: boolean; info?: string }> = [];

  // Test 1: IDs únicos
  const ids = ROLES.map((r) => r.id);
  const set = new Set(ids);
  results.push({
    name: "IDs únicos",
    pass: ids.length === set.size,
    info: `unique=${set.size}/total=${ids.length}`,
  });

  // Test 2: cada combinación capa/sector tiene al menos 1 perfil
  CAPAS.forEach((c) => {
    ["Todos", "Público", "Privado"].forEach((s) => {
      const count = ROLES.filter(
        (r) => r.capa === c && (s === "Todos" || r.sector === s)
      ).length;
      results.push({
        name: `Perfiles ${c}/${s}`,
        pass: count > 0,
        info: `count=${count}`,
      });
    });
  });

  // Test 3: campos mínimos presentes
  ROLES.forEach((r) => {
    const ok =
      r.responsabilidades.length > 0 &&
      r.kpis.length > 0 &&
      r.mensajes.length > 0;
    results.push({ name: `Campos mínimos: ${r.id}`, pass: ok });
  });

  // Test 4: íconos renderizables
  try {
    ROLES.forEach((r) => {
      const Icon = r.icon || IconSparkles;
      const el = <Icon className="hidden" />;
      if (!el) throw new Error("no element");
    });
    results.push({ name: "Íconos renderizables", pass: true });
  } catch (e) {
    results.push({
      name: "Íconos renderizables",
      pass: false,
      info: String(e),
    });
  }

  return results;
}

// =====================
// Componente principal
// =====================

export default function StakeholderMap() {
  const [capa, setCapa] = useState<(typeof CAPAS)[number]>("Decisor");
  const [sector, setSector] = useState<(typeof SECTORES)[number]>("Todos");
  const [focusIndex, setFocusIndex] = useState<number>(0);

  // Ejecutar tests una sola vez
  useEffect(() => {
    const res = runSmokeTests();
    // No UI – sólo consola
    // eslint-disable-next-line no-console
    console.table(res);
  }, []);

  const rolesFiltrados = useMemo(() => {
    return ROLES.filter(
      (r) => r.capa === capa && (sector === "Todos" || r.sector === sector)
    );
  }, [capa, sector]);

  const hasAny = rolesFiltrados.length > 0;
  const focusRole = hasAny
    ? rolesFiltrados[Math.min(focusIndex, rolesFiltrados.length - 1)]
    : null;

  const exportTxt = () => {
    const header = `Mapa de Stakeholders — ${new Date().toLocaleString()}\nCapa: ${capa} | Sector: ${sector}\n\n`;
    const body = rolesFiltrados
      .map((r, i) => {
        return [
          `${i + 1}. ${r.titulo} [${r.sector}]`,
          `   Responsabilidades: ${r.responsabilidades.join("; ")}`,
          `   KPIs: ${r.kpis.join(", ")}`,
          `   Dolores: ${r.dolores.join(", ")}`,
          `   Mensajes: ${r.mensajes.join(" | ")}`,
        ].join("\n");
      })
      .join("\n\n");
    downloadTXT(`stakeholders_${capa}_${sector}.txt`, header + body);
  };

  const next = () =>
    hasAny && setFocusIndex((i) => (i + 1) % rolesFiltrados.length);
  const prev = () =>
    hasAny &&
    setFocusIndex(
      (i) => (i - 1 + rolesFiltrados.length) % rolesFiltrados.length
    );

  return (
    <div
      className={classNames(
        "min-h-screen w-full text-white",
        "bg-gradient-to-br from-slate-900 via-blue-950 to-black"
      )}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <IconSparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-semibold tracking-tight">
                Mapa de Stakeholders
              </h1>
              <p className="text-xs/5 text-white/60">
                Datum Redsoft · Decisores e Implementadores
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Capa toggle */}
            <div className="inline-flex rounded-2xl bg-white/5 p-1 shadow-inner shadow-white/10">
              {CAPAS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCapa(c);
                    setFocusIndex(0);
                  }}
                  className={classNames(
                    "px-3 sm:px-4 py-1.5 rounded-xl text-sm transition",
                    capa === c
                      ? "bg-white text-slate-900"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            {/* Sector filter */}
            <div className="inline-flex rounded-2xl bg-white/5 p-1 shadow-inner shadow-white/10 ml-2">
              {SECTORES.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSector(s);
                    setFocusIndex(0);
                  }}
                  className={classNames(
                    "px-3 sm:px-4 py-1.5 rounded-xl text-sm transition",
                    sector === s
                      ? "bg-white text-slate-900"
                      : "text-white/80 hover:text-white"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Actions */}
            <button
              onClick={exportTxt}
              className="ml-3 inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-3 py-1.5 text-sm shadow hover:shadow-lg active:scale-[.99]"
              title="Exportar TXT"
            >
              <IconFileDown className="h-4 w-4" /> Exportar
            </button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,.1)]">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/0 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/0 blur-3xl" />

          <div className="flex flex-col lg:flex-row items-start gap-6">
            <div className="flex-1 transition-opacity duration-500">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                Stakeholders críticos para{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200">
                  transformación digital
                </span>
              </h2>
              <p className="mt-3 text-white/70 max-w-2xl">
                Navega por capas, filtra por sector y profundiza en
                responsabilidades, KPIs, dolores y mensajes clave. Diseñado para
                abrir conversación con el equipo directivo y dueños de Datum
                Redsoft.
              </p>
            </div>
            <div className="flex-none">
              <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm backdrop-blur">
                <div className="flex items-center gap-2 text-white/80">
                  <IconUsers className="h-4 w-4" /> {rolesFiltrados.length}{" "}
                  perfiles mostrados
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid + Detail */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grid */}
        <div className="lg:col-span-2">
          {!hasAny ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/70">
              No hay perfiles para la combinación seleccionada.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {rolesFiltrados.map((r, idx) => {
                const Icon = r.icon || IconSparkles;
                const active = idx === focusIndex;
                return (
                  <button
                    key={r.id}
                    onClick={() => setFocusIndex(idx)}
                    className={classNames(
                      "group relative w-full text-left rounded-3xl border p-5 sm:p-6 transition",
                      "border-white/10 bg-white/5 hover:bg-white/10 hover:-translate-y-0.5",
                      active ? "ring-2 ring-blue-400/60" : ""
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0">
                        <div
                          className={classNames(
                            "h-12 w-12 rounded-2xl flex items-center justify-center transition-colors",
                            active
                              ? "bg-gradient-to-br from-blue-400 to-indigo-500 text-slate-900"
                              : "bg-white/10 text-white"
                          )}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/80 border border-white/10">
                            {r.capa}
                          </span>
                          <span className="inline-flex items-center rounded-full bg-white text-slate-900 px-2 py-0.5 text-[10px] uppercase tracking-wide">
                            {r.sector}
                          </span>
                        </div>
                        <h3 className="mt-2 text-base sm:text-lg font-semibold tracking-tight text-white">
                          {r.titulo}
                        </h3>
                        <p className="mt-1 text-xs text-white/70 line-clamp-2">
                          {r.responsabilidades.slice(0, 2).join(" · ")}
                        </p>
                      </div>
                    </div>

                    {/* Hover micro-insights */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-white/70">
                      <div>
                        <div className="text-white/50">KPIs</div>
                        <div className="truncate" title={r.kpis.join(", ")}>
                          {r.kpis.slice(0, 2).join(" · ")}
                        </div>
                      </div>
                      <div>
                        <div className="text-white/50">Dolores</div>
                        <div className="truncate" title={r.dolores.join(", ")}>
                          {r.dolores.slice(0, 2).join(" · ")}
                        </div>
                      </div>
                      <div>
                        <div className="text-white/50">Mensajes</div>
                        <div
                          className="truncate"
                          title={r.mensajes.join(" | ")}
                        >
                          {r.mensajes[0]}
                        </div>
                      </div>
                    </div>

                    {/* Accent underline */}
                    <div
                      className={classNames(
                        "absolute left-5 right-5 -bottom-[1px] h-[2px]",
                        active
                          ? "bg-gradient-to-r from-blue-400 to-indigo-500"
                          : "bg-white/10 group-hover:bg-white/20"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide border border-white/10">
                  Detalle
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="rounded-full bg-white/10 p-2 hover:bg-white/20"
                >
                  <IconChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  className="rounded-full bg-white/10 p-2 hover:bg-white/20"
                >
                  <IconChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {focusRole ? (
              <div className="mt-4 transition-opacity duration-200">
                <div className="flex items-start gap-3">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 text-slate-900 flex items-center justify-center shadow-lg shadow-blue-500/30">
                    {(() => {
                      const DetailIcon = focusRole.icon || IconSparkles;
                      return <DetailIcon className="h-6 w-6" />;
                    })()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-white/80 border border-white/10">
                        {focusRole.capa}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-white text-slate-900 px-2 py-0.5 text-[10px] uppercase tracking-wide">
                        {focusRole.sector}
                      </span>
                    </div>
                    <h4 className="mt-2 text-lg font-semibold tracking-tight">
                      {focusRole.titulo}
                    </h4>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <section>
                    <div className="text-white/60 text-xs uppercase tracking-wide">
                      Responsabilidades
                    </div>
                    <ul className="mt-1 list-disc pl-4 text-white/90 space-y-1">
                      {focusRole.responsabilidades.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="text-white/60 text-xs uppercase tracking-wide">
                      KPIs
                    </div>
                    <div className="mt-1 flex flex-wrap gap-2">
                      {focusRole.kpis.map((k) => (
                        <span
                          key={k}
                          className="inline-flex items-center rounded-full bg-white text-slate-900 px-2 py-1 text-xs shadow"
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section>
                    <div className="text-white/60 text-xs uppercase tracking-wide">
                      Dolores
                    </div>
                    <ul className="mt-1 list-disc pl-4 text-white/90 space-y-1">
                      {focusRole.dolores.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <div className="text-white/60 text-xs uppercase tracking-wide">
                      Mensajes clave
                    </div>
                    <ul className="mt-1 list-disc pl-4 text-white/90 space-y-1">
                      {focusRole.mensajes.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            ) : (
              <div className="mt-4 text-white/70">
                Selecciona un perfil para ver el detalle.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-white/40">
            Datum RedSoft · Direccionamiento Estratégico · ©{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
