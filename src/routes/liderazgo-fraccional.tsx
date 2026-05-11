import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Target,
  TrendingUp,
  ShieldCheck,
  Gauge,
  Layers,
  Workflow,
  BrainCircuit,
  Sparkles,
  Rocket,
  LineChart,
  Users,
  Building2,
  Briefcase,
  Cpu,
  Award,
  Settings2,
  ClipboardCheck,
  BarChart3,
} from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo-progresiva.webp";

export const Route = createFileRoute("/liderazgo-fraccional")({
  head: () => ({
    meta: [
      { title: "Liderazgo Fraccional para PYMEs | CFO, CTO, CPO y CQO Fractional | PROGRESIVA" },
      {
        name: "description",
        content:
          "Liderazgo Fraccional para empresas en crecimiento: accede a CFO, CTO, CPO y CQO senior sin asumir el costo de una posición ejecutiva de tiempo completo.",
      },
      {
        name: "keywords",
        content:
          "liderazgo fraccional, servicios fraccionales para empresas, CFO fractional, CTO fractional, CPO fractional, CQO fractional, dirección ejecutiva fraccional, consultoría estratégica para empresas, liderazgo para pymes",
      },
      { property: "og:title", content: "Liderazgo Fraccional · PROGRESIVA" },
      {
        property: "og:description",
        content:
          "Dirección ejecutiva experta, flexible y enfocada en resultados: CFO, CTO, CPO y CQO Fractional para PYMEs.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LiderazgoFraccionalPage,
});

function LiderazgoFraccionalPage() {
  return (
    <div className="min-h-screen bg-background">
      <HubNav />
      <main>
        <HubHero />
        <HubContext />
        <HubProblems />
        <HubWhatIs />
        <HubLeaders />
        <HubComparison />
        <HubMethodology />
        <HubBenefits />
        <HubMidCTA />
        <HubFAQ />
        <HubFinalCTA />
      </main>
      <HubFooter />
    </div>
  );
}

/* ───────── NAV ───────── */
function HubNav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-white/85 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="PROGRESIVA" className="h-9 w-auto" />
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.22em] text-foreground/55 font-semibold border-l border-border pl-3">
            Liderazgo Fraccional
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          <a href="#contexto" className="hover:text-brand-green-deep transition">Contexto</a>
          <a href="#que-es" className="hover:text-brand-green-deep transition">Qué es</a>
          <a href="#lideres" className="hover:text-brand-green-deep transition">Tipos</a>
          <a href="#metodologia" className="hover:text-brand-green-deep transition">Metodología</a>
          <a href="#faq" className="hover:text-brand-green-deep transition">FAQ</a>
        </nav>
        <a
          href="#contacto"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-5 py-2.5 text-sm font-semibold shadow-card hover:shadow-glow transition"
        >
          Agenda sesión
        </a>
      </div>
    </header>
  );
}

/* ───────── HERO ───────── */
function HubHero() {
  return (
    <section id="top" className="relative pt-28 lg:pt-36 pb-24 overflow-hidden bg-gradient-hero text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.68_0.18_145/0.22),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(oklch(1_0_0)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/85 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
            Hub de servicios fraccionales
          </div>
          <h1 className="mt-6 font-display font-extrabold leading-[1.04] text-4xl sm:text-5xl lg:text-[58px]">
            Liderazgo Fraccional para empresas que quieren crecer<br />
            <span className="text-transparent bg-clip-text bg-gradient-accent">con dirección estratégica.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed font-light">
            Accede a líderes expertos en finanzas, tecnología, producto, procesos y calidad
            <span className="text-white font-medium"> sin asumir el costo</span> de una posición ejecutiva de tiempo completo.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-7 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition"
            >
              <Calendar className="h-4 w-4" /> Agenda una sesión estratégica
            </a>
            <a
              href="#lideres"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/[0.1] transition"
            >
              Conoce qué líder necesita tu empresa <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-2xl">
            {[
              { icon: LineChart, k: "CFO", v: "Finanzas" },
              { icon: Cpu, k: "CTO", v: "Tecnología" },
              { icon: Layers, k: "CPO", v: "Producto / Procesos" },
              { icon: Award, k: "CQO", v: "Calidad" },
            ].map(({ icon: Icon, k, v }) => (
              <div key={k} className="border-l-2 border-brand-green/60 pl-3">
                <Icon className="h-4 w-4 text-brand-green mb-2" />
                <div className="font-display font-bold text-base text-white">{k} Fractional</div>
                <div className="text-xs text-white/60 leading-tight mt-1">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <HeroMock />
        </div>
      </div>
    </section>
  );
}

function HeroMock() {
  const items = [
    { icon: LineChart, t: "CFO", d: "Rentabilidad y caja" },
    { icon: Cpu, t: "CTO", d: "Tecnología e IA" },
    { icon: Layers, t: "CPO", d: "Producto y procesos" },
    { icon: Award, t: "CQO", d: "Calidad y estándares" },
  ];
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 rounded-3xl bg-gradient-accent opacity-25 blur-3xl" />
      <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 shadow-elev">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-brand-green font-bold">Comité Ejecutivo</div>
            <div className="font-display font-bold text-white text-sm mt-0.5">Liderazgo bajo demanda</div>
          </div>
          <div className="text-[10px] text-white/50">on-demand</div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="h-9 w-9 rounded-lg bg-gradient-accent grid place-items-center text-brand-navy-deep mb-2">
                <Icon className="h-4 w-4" />
              </div>
              <div className="font-display font-bold text-white text-sm">{t} Fractional</div>
              <div className="text-[11px] text-white/60 mt-0.5">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────── CONTEXTO ───────── */
function HubContext() {
  return (
    <section id="contexto" className="py-24 bg-white">
      <div className="mx-auto max-w-5xl px-5 lg:px-8 text-center">
        <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Por qué ahora</div>
        <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
          Cuando una empresa crece, necesita <span className="text-brand-green-deep">dirección especializada</span>.
        </h2>
        <p className="mt-6 text-lg text-foreground/70 leading-relaxed">
          Muchas empresas llegan a una etapa donde necesitan tomar mejores decisiones, ordenar su operación,
          mejorar su rentabilidad, adoptar tecnología, profesionalizar procesos o elevar sus estándares de calidad.
          Sin embargo, contratar un equipo C-Level completo puede ser costoso o innecesario en etapas tempranas.
        </p>
        <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
          El <span className="font-semibold text-brand-navy">liderazgo fraccional</span> permite acceder a ejecutivos
          expertos por demanda, con foco estratégico, acompañamiento práctico y resultados medibles.
        </p>
      </div>
    </section>
  );
}

/* ───────── PROBLEMS ───────── */
function HubProblems() {
  const items = [
    { icon: LineChart, t: "Falta de claridad financiera" },
    { icon: Cpu, t: "Decisiones tecnológicas sin estrategia" },
    { icon: Workflow, t: "Procesos desordenados o poco escalables" },
    { icon: Gauge, t: "Baja eficiencia operativa" },
    { icon: BarChart3, t: "Falta de indicadores de gestión" },
    { icon: ShieldCheck, t: "Problemas de calidad en productos o entregas" },
    { icon: Rocket, t: "Crecimiento sin estructura" },
    { icon: Users, t: "Equipos sin dirección ejecutiva especializada" },
  ];
  return (
    <section className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">El problema real</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Problemas que resuelve el liderazgo fraccional.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            Brechas comunes que limitan el crecimiento de empresas pequeñas y medianas.
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, t }) => (
            <div
              key={t}
              className="bg-white rounded-2xl p-6 shadow-card border border-border/60 hover:border-brand-green/50 hover:-translate-y-1 transition"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-brand grid place-items-center text-white shadow-card">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display font-bold text-base text-brand-navy leading-snug">{t}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── WHAT IS ───────── */
function HubWhatIs() {
  const benefits = [
    { icon: Briefcase, t: "Menor costo", d: "Frente a una contratación ejecutiva permanente." },
    { icon: Award, t: "Experiencia senior", d: "Acceso inmediato a líderes con trayectoria comprobada." },
    { icon: ClipboardCheck, t: "Planes concretos", d: "Diagnóstico, prioridades y planes de acción accionables." },
    { icon: Settings2, t: "Acompañamiento flexible", d: "Por horas, comités o mensual, según el negocio." },
  ];
  return (
    <section id="que-es" className="py-24 bg-brand-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.68_0.18_145/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green font-bold">Qué es el liderazgo fraccional</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
            Dirección ejecutiva experta,<br />
            <span className="text-transparent bg-clip-text bg-gradient-accent">flexible y enfocada en resultados.</span>
          </h2>
          <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-2xl">
            El liderazgo fraccional conecta a tu empresa con líderes senior que acompañan áreas críticas del negocio
            de forma parcial, estratégica y práctica. No se trata solo de asesoría: diagnosticamos, priorizamos,
            diseñamos planes de acción e implementamos mejoras junto al equipo.
          </p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur p-7 hover:border-brand-green/60 hover:bg-white/[0.06] transition">
              <div className="h-12 w-12 rounded-xl bg-gradient-accent grid place-items-center text-brand-navy-deep shadow-glow">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display font-bold text-lg">{t}</h3>
              <p className="mt-2 text-white/70 leading-relaxed text-sm">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── LEADERS GRID ───────── */
type Leader = {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  cta: string;
  href: string;
  icon: typeof LineChart;
  internal?: boolean;
};

const LEADERS: Leader[] = [
  {
    code: "CFO",
    title: "CFO Fractional",
    subtitle: "Dirección financiera estratégica para crecer con rentabilidad",
    description:
      "Ideal para empresas que necesitan ordenar sus finanzas, mejorar flujo de caja, controlar costos, construir presupuestos, definir indicadores financieros y tomar decisiones basadas en números.",
    services: [
      "Planeación financiera",
      "Flujo de caja",
      "Presupuestos",
      "Rentabilidad",
      "Costos",
      "Indicadores financieros",
      "Estrategia de crecimiento",
    ],
    cta: "Ver servicio CFO Fractional",
    href: "/",
    icon: LineChart,
    internal: true,
  },
  {
    code: "CTO",
    title: "CTO Fractional",
    subtitle: "Dirección tecnológica para transformar y escalar el negocio",
    description:
      "Ideal para empresas que necesitan adoptar tecnología, automatizar procesos, implementar inteligencia artificial, migrar a la nube, integrar sistemas y diseñar soluciones tecnológicas que impulsen el crecimiento.",
    services: [
      "Transformación digital",
      "Adopción de IA",
      "Automatización de procesos",
      "Migración a la nube",
      "Computación de borde",
      "Arquitectura tecnológica",
      "Integración de sistemas",
    ],
    cta: "Ver servicio CTO Fractional",
    href: "/cto",
    icon: Cpu,
    internal: true,
  },
  {
    code: "CPO",
    title: "CPO Fractional",
    subtitle: "Dirección de producto, procesos y operación para escalar con orden",
    description:
      "Ideal para empresas que necesitan estructurar su oferta, mejorar sus procesos internos, optimizar la experiencia del cliente, ordenar la operación y convertir ideas en productos o servicios sostenibles.",
    services: [
      "Estrategia de producto",
      "Optimización de procesos",
      "Gestión operativa",
      "Diseño de modelos de servicio",
      "Mejora de experiencia del cliente",
      "Priorización de iniciativas",
      "Estandarización operativa",
    ],
    cta: "Ver servicio CPO Fractional",
    href: "#contacto",
    icon: Layers,
  },
  {
    code: "CQO",
    title: "CQO Fractional",
    subtitle: "Dirección de calidad para mejorar estándares, procesos y resultados",
    description:
      "Ideal para empresas que necesitan fortalecer la calidad de sus productos, servicios, procesos, entregas y experiencia del cliente. Ayuda a reducir errores, crear estándares, medir desempeño y asegurar mejora continua.",
    services: [
      "Gestión de calidad",
      "Estandarización de procesos",
      "Indicadores de calidad",
      "Auditoría interna",
      "Mejora continua",
      "Control de riesgos operativos",
      "Experiencia del cliente",
      "Cumplimiento de estándares",
    ],
    cta: "Ver servicio CQO Fractional",
    href: "#contacto",
    icon: Award,
  },
];

function HubLeaders() {
  return (
    <section id="lideres" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Tipos de liderazgo fraccional</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Cuatro líderes para las áreas más estratégicas del negocio.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            Elige el rol fraccional que mejor responde a la etapa y prioridades de tu empresa.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {LEADERS.map((l) => (
            <article
              key={l.code}
              className="group relative rounded-3xl border border-border/60 bg-white p-8 shadow-card hover:shadow-elev hover:border-brand-green/50 transition flex flex-col"
            >
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-gradient-brand grid place-items-center text-white shadow-card">
                  <l.icon className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-brand-green-deep font-bold">{l.code} Fractional</div>
                  <h3 className="mt-1 font-display font-extrabold text-2xl text-brand-navy leading-tight">{l.title}</h3>
                  <p className="mt-1 text-sm text-foreground/70 font-medium">{l.subtitle}</p>
                </div>
              </div>
              <p className="mt-5 text-foreground/70 leading-relaxed text-sm">{l.description}</p>
              <div className="mt-5">
                <div className="text-[10px] uppercase tracking-wider text-brand-navy/70 font-bold">Servicios clave</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {l.services.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center rounded-full bg-brand-mist text-brand-navy text-xs font-medium px-3 py-1.5 border border-border/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-7 pt-6 border-t border-border/60 flex items-center justify-between">
                {l.internal ? (
                  <Link
                    to={l.href}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-5 py-2.5 text-sm font-semibold shadow-card hover:shadow-glow transition"
                  >
                    {l.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={l.href}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-5 py-2.5 text-sm font-semibold shadow-card hover:shadow-glow transition"
                  >
                    {l.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── COMPARISON ───────── */
function HubComparison() {
  const rows = [
    { need: "Mejorar rentabilidad y flujo de caja", leader: "CFO Fractional", result: "Finanzas claras y decisiones rentables." },
    { need: "Adoptar tecnología, IA o automatización", leader: "CTO Fractional", result: "Operación más eficiente y escalable." },
    { need: "Ordenar producto, operación o procesos", leader: "CPO Fractional", result: "Crecimiento con estructura." },
    { need: "Mejorar calidad y reducir errores", leader: "CQO Fractional", result: "Estándares claros y mejora continua." },
  ];
  return (
    <section className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Guía rápida</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            ¿Qué líder fraccional necesita tu empresa?
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-border/60 bg-white shadow-card">
          <div className="hidden md:grid grid-cols-12 bg-brand-navy text-white text-xs uppercase tracking-wider font-bold">
            <div className="col-span-5 px-6 py-4">Necesidad de la empresa</div>
            <div className="col-span-3 px-6 py-4">Líder recomendado</div>
            <div className="col-span-4 px-6 py-4">Resultado esperado</div>
          </div>
          {rows.map((r, i) => (
            <div
              key={r.leader}
              className={`grid grid-cols-1 md:grid-cols-12 ${i % 2 ? "bg-brand-mist/40" : "bg-white"} border-t border-border/60`}
            >
              <div className="md:col-span-5 px-6 py-5 text-foreground/80 font-medium flex items-start gap-3">
                <Compass className="h-4 w-4 text-brand-green-deep mt-1 shrink-0" />
                {r.need}
              </div>
              <div className="md:col-span-3 px-6 py-5 text-brand-navy font-display font-bold">
                {r.leader}
              </div>
              <div className="md:col-span-4 px-6 py-5 text-foreground/70">{r.result}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── METHODOLOGY ───────── */
function HubMethodology() {
  const steps = [
    { t: "Diagnóstico inicial", d: "Entendemos la empresa, el equipo y los retos actuales." },
    { t: "Identificación de brechas", d: "Detectamos riesgos, fugas y oportunidades concretas." },
    { t: "Priorización estratégica", d: "Definimos qué decisiones generan más impacto a corto y mediano plazo." },
    { t: "Plan de acción", d: "Construimos un roadmap claro, medible y ejecutable." },
    { t: "Implementación con el equipo", d: "Acompañamos la ejecución junto a tu equipo interno." },
    { t: "Medición de resultados", d: "Definimos KPIs y revisamos avances en comités periódicos." },
    { t: "Optimización continua", d: "Ajustamos el plan en función de los resultados y aprendizajes." },
  ];
  return (
    <section id="metodologia" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Metodología</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Cómo trabajamos el liderazgo fraccional.
          </h2>
        </div>
        <ol className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <li
              key={s.t}
              className="relative rounded-2xl border border-border/60 bg-brand-mist p-6 shadow-card hover:-translate-y-1 transition"
            >
              <div className="text-[10px] uppercase tracking-wider text-brand-green-deep font-bold">Paso {i + 1}</div>
              <h3 className="mt-2 font-display font-bold text-brand-navy text-lg leading-snug">{s.t}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── BENEFITS ───────── */
function HubBenefits() {
  const benefits = [
    { icon: Briefcase, t: "Conocimiento ejecutivo", d: "Sin contratar tiempo completo." },
    { icon: Target, t: "Mejor toma de decisiones", d: "Con criterio senior y datos." },
    { icon: ShieldCheck, t: "Mayor control", d: "Financiero, tecnológico, operativo y de calidad." },
    { icon: Rocket, t: "Implementación práctica", d: "No solo consultoría: ejecución real." },
    { icon: Gauge, t: "Reducción de riesgos", d: "Identificación temprana de fugas y errores." },
    { icon: TrendingUp, t: "Mayor eficiencia", d: "Procesos y equipos enfocados en lo importante." },
    { icon: Building2, t: "Escalabilidad", d: "Estructura preparada para crecer." },
    { icon: Sparkles, t: "Acompañamiento estratégico", d: "Adaptado a la etapa del negocio." },
  ];
  return (
    <section className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Beneficios</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Beneficios para tu empresa.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="bg-white rounded-2xl p-6 shadow-card border border-border/60 hover:border-brand-green/50 hover:-translate-y-1 transition"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-accent grid place-items-center text-brand-navy-deep shadow-card">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display font-bold text-base text-brand-navy">{t}</h3>
              <p className="mt-1.5 text-sm text-foreground/65 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── MID CTA ───────── */
function HubMidCTA() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="rounded-3xl p-10 bg-gradient-brand text-white shadow-elev flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display font-semibold text-xl md:text-2xl leading-snug max-w-2xl">
            No todas las empresas necesitan el mismo líder. Identifiquemos cuál es el rol fraccional que puede generar más impacto en tu negocio.
          </p>
          <a
            href="#contacto"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-7 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition"
          >
            Solicitar diagnóstico <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
function HubFAQ() {
  const faqs = [
    {
      q: "¿Qué significa liderazgo fraccional?",
      a: "Es contar con un ejecutivo senior (CFO, CTO, CPO o CQO) por una fracción de tiempo: horas semanales, comités o un esquema mensual, en lugar de contratarlo a tiempo completo.",
    },
    {
      q: "¿Es lo mismo que una consultoría?",
      a: "No. La consultoría tradicional entrega recomendaciones; el liderazgo fraccional asume rol ejecutivo: decide, prioriza, lidera al equipo e implementa con responsabilidad por los resultados.",
    },
    {
      q: "¿Cuánto tiempo acompaña un líder fraccional?",
      a: "Depende de la necesidad. Hay acompañamientos de 3, 6 o 12 meses, así como esquemas continuos. Lo definimos en conjunto luego del diagnóstico inicial.",
    },
    {
      q: "¿Mi empresa necesita CFO, CTO, CPO o CQO?",
      a: "Si el reto es financiero, un CFO. Si es tecnológico, un CTO. Si es de producto, operación o procesos, un CPO. Si es de calidad y estándares, un CQO. En el diagnóstico ayudamos a definirlo con claridad.",
    },
    {
      q: "¿Este servicio aplica para pequeñas y medianas empresas?",
      a: "Sí. Está diseñado especialmente para PYMEs que necesitan dirección ejecutiva pero aún no justifican un C-Level de tiempo completo.",
    },
    {
      q: "¿Se puede iniciar con un diagnóstico?",
      a: "Sí. Recomendamos siempre empezar con un diagnóstico estructurado para identificar prioridades antes de definir el modelo de acompañamiento.",
    },
  ];
  return (
    <section id="faq" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Preguntas frecuentes</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Respuestas claras antes de empezar.
          </h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl bg-white border border-border/60 shadow-card overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display font-bold text-brand-navy text-base sm:text-lg">{q}</span>
        <span className={`h-8 w-8 rounded-full bg-brand-mist grid place-items-center text-brand-green-deep transition ${open ? "rotate-45" : ""}`}>
          <span className="text-xl leading-none">+</span>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6 -mt-1 text-foreground/70 leading-relaxed text-sm">{a}</div>
      )}
    </div>
  );
}

/* ───────── FINAL CTA ───────── */
function HubFinalCTA() {
  return (
    <section id="contacto" className="py-24 bg-brand-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.68_0.18_145/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl px-5 lg:px-8 text-center">
        <div className="text-xs uppercase tracking-[0.25em] text-brand-green font-bold">El siguiente paso</div>
        <h2 className="mt-5 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
          Convierte la experiencia ejecutiva en una<br />
          <span className="text-transparent bg-clip-text bg-gradient-accent">ventaja para tu empresa.</span>
        </h2>
        <p className="mt-6 text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
          Con Liderazgo Fraccional puedes acceder a dirección estratégica especializada en las áreas
          que más impactan el crecimiento de tu negocio.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="https://wa.me/573156743829?text=Hola%2C%20quiero%20agendar%20una%20sesi%C3%B3n%20estrat%C3%A9gica%20de%20Liderazgo%20Fraccional"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-7 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition"
          >
            <Calendar className="h-4 w-4" /> Agenda una sesión estratégica
          </a>
          <a
            href="#lideres"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/[0.1] transition"
          >
            Explorar servicios fraccionales <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────── FOOTER ───────── */
function HubFooter() {
  return (
    <footer className="bg-brand-navy text-white/70 py-12">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="PROGRESIVA" className="h-8 w-auto" />
          <span className="text-sm">© {new Date().getFullYear()} PROGRESIVA · Liderazgo Fraccional</span>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <Link to="/" className="hover:text-white transition">CFO Fractional</Link>
          <Link to="/cto" className="hover:text-white transition">CTO Fractional</Link>
          <a href="#lideres" className="hover:text-white transition">CPO Fractional</a>
          <a href="#lideres" className="hover:text-white transition">CQO Fractional</a>
        </div>
      </div>
    </footer>
  );
}
