import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  Cpu,
  Cloud,
  ShieldCheck,
  Workflow,
  
  BrainCircuit,
  Network,
  LineChart,
  Server,
  Layers,
  CheckCircle2,
  Sparkles,
  Gauge,
  Zap,
  Target,
  Rocket,
  Settings2,
  CircuitBoard,
  PlugZap,
  
  Eye,
  TrendingUp,
} from "lucide-react";
import logo from "@/assets/logo-progresiva.webp";
import carlos from "@/assets/carlos-garcia.png";

export const Route = createFileRoute("/cto")({
  head: () => ({
    meta: [
      { title: "CTO Fractional Colombia | Estrategia Tecnológica para PYMEs | SSOLIT" },
      {
        name: "description",
        content:
          "CTO Fractional para PYMEs en Colombia: transformación digital, adopción de IA, automatización, migración a la nube y arquitectura tecnológica con SSOLIT.",
      },
      {
        name: "keywords",
        content:
          "CTO Fractional Colombia, transformación digital PYMEs, adopción de IA empresarial, automatización de procesos, migración a la nube, arquitectura tecnológica",
      },
      { property: "og:title", content: "CTO Fractional · SSOLIT" },
      {
        property: "og:description",
        content:
          "Dirección tecnológica estratégica sin contratar un CTO de tiempo completo. Carlos García y SSOLIT.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CTOPage,
});

function CTOPage() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <CTONav />
      <main>
        <CTOHero />
        <CTOProblems />
        <CTOValue />
        <CTOServices />
        <CTOMaturity />
        <CTOBenefits />
        <CTOMethodology />
        <CTOCarlos />
        <CTOUseCases />
        <CTOLeadForm />
        <CTOFinalCTA />
      </main>
      <CTOFooter />
      <Toaster />
    </div>
  );
}

/* ───────────────────────── NAV ───────────────────────── */
function CTONav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-white/85 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="SSOLIT" className="h-9 w-auto" />
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.22em] text-foreground/55 font-semibold border-l border-border pl-3">
            CTO Fractional
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          <a href="#problemas" className="hover:text-tech-cyan-deep transition">Problemas</a>
          <a href="#valor" className="hover:text-tech-cyan-deep transition">Propuesta</a>
          <a href="#servicios" className="hover:text-tech-cyan-deep transition">Servicios</a>
          <a href="#madurez" className="hover:text-tech-cyan-deep transition">Madurez</a>
          <a href="#metodologia" className="hover:text-tech-cyan-deep transition">Metodología</a>
          <a href="#contacto" className="hover:text-tech-cyan-deep transition">Contacto</a>
        </nav>
        <a
          href="#contacto"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-tech text-white px-5 py-2.5 text-sm font-semibold shadow-card hover:shadow-glow transition"
        >
          Agenda evaluación
        </a>
      </div>
    </header>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
function CTOHero() {
  return (
    <section id="top" className="relative pt-28 lg:pt-36 pb-24 overflow-hidden bg-gradient-tech text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.14_210/0.25),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.62_0.16_215/0.30),transparent_55%)]" />
      <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(oklch(1_0_0)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0)_1px,transparent_1px)] [background-size:48px_48px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/85 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-tech-cyan animate-pulse" />
            Liderazgo Tecnológico Fraccional · CTO
          </div>
          <h1 className="mt-6 font-display font-extrabold leading-[1.04] text-4xl sm:text-5xl lg:text-[60px]">
            CTO Fractional para PYMEs<br />
            <span className="text-transparent bg-clip-text bg-gradient-cyan">que quieren crecer con tecnología.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed font-light">
            Dirección tecnológica estratégica sin contratar un CTO de tiempo completo.
            <span className="text-white font-medium"> SSOLIT acompaña a su empresa</span> a adoptar tecnología, datos e IA con un roadmap claro y rentable.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-tech-cyan text-brand-navy-deep px-7 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition"
            >
              Agenda una evaluación tecnológica <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#madurez"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/[0.1] transition"
            >
              Conoce tu nivel de madurez digital
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-5 max-w-xl">
            {[
              { icon: BrainCircuit, k: "Estrategia", v: "tecnológica ejecutiva" },
              { icon: Workflow, k: "Eficiencia", v: "en procesos clave" },
              { icon: ShieldCheck, k: "Confianza", v: "datos y seguridad" },
            ].map(({ icon: Icon, k, v }) => (
              <div key={k} className="border-l-2 border-tech-cyan/60 pl-3">
                <Icon className="h-4 w-4 text-tech-cyan mb-2" />
                <div className="font-display font-bold text-base text-white">{k}</div>
                <div className="text-xs text-white/60 leading-tight mt-1">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <TechMock />
        </div>
      </div>
    </section>
  );
}

function TechMock() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 rounded-3xl bg-gradient-cyan opacity-25 blur-3xl" />
      <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 shadow-elev">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-tech-cyan font-bold">Tech Roadmap</div>
            <div className="font-display font-bold text-white text-sm mt-0.5">Madurez digital</div>
          </div>
          <div className="text-[10px] text-white/50">Q2 · 2026</div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { l: "Automatización", v: "68%", t: "+22pt" },
            { l: "Datos integrados", v: "5/7", t: "+2" },
            { l: "Adopción IA", v: "Activa", t: "RPA + LLM" },
            { l: "Cloud ready", v: "92%", t: "+30pt" },
          ].map((k) => (
            <div key={k.l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="text-[10px] uppercase tracking-wider text-white/50">{k.l}</div>
              <div className="font-display font-bold text-white text-lg mt-1">{k.v}</div>
              <div className="text-[10px] text-tech-cyan mt-0.5">{k.t}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <div className="text-[10px] uppercase tracking-wider text-white/50">Roadmap · 6 trimestres</div>
            <div className="text-[10px] text-tech-cyan">Plan ejecutivo</div>
          </div>
          <div className="mt-3 space-y-2">
            {[
              { l: "Diagnóstico", w: "100%" },
              { l: "Integración", w: "78%" },
              { l: "Automatización", w: "62%" },
              { l: "IA aplicada", w: "40%" },
            ].map((r) => (
              <div key={r.l}>
                <div className="flex justify-between text-[10px] text-white/60">
                  <span>{r.l}</span>
                  <span>{r.w}</span>
                </div>
                <div className="h-1.5 mt-1 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-cyan rounded-full" style={{ width: r.w }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white text-brand-navy p-3.5 shadow-card max-w-[230px] hidden sm:block border border-border/60">
        <div className="text-[10px] uppercase tracking-wider text-tech-cyan-deep font-bold">Decisión tecnológica</div>
        <div className="font-display font-semibold mt-1 leading-snug text-sm">
          "El CTO no codifica. Define dirección."
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── PROBLEMS ───────────────────────── */
function CTOProblems() {
  const items = [
    { icon: PlugZap, t: "Sistemas desconectados", d: "ERP, CRM, facturación y operación viven en silos que duplican trabajo." },
    { icon: Workflow, t: "Procesos manuales", d: "El equipo gasta horas en tareas repetitivas que la tecnología debería resolver." },
    { icon: BrainCircuit, t: "Baja adopción de IA", d: "La IA llegó a la empresa, pero nadie sabe dónde aplicarla con retorno claro." },
    { icon: Gauge, t: "Tecnología sin retorno", d: "Se paga por software y licencias sin medir el impacto en el negocio." },
    { icon: ShieldCheck, t: "Riesgos de ciberseguridad", d: "Información crítica sin controles básicos ni plan de continuidad." },
    { icon: Target, t: "Falta de estrategia digital", d: "Decisiones reactivas y proyectos sueltos sin un norte tecnológico." },
    { icon: Cloud, t: "Migración a la nube difícil", d: "Saben que deben migrar, pero no saben por dónde ni con qué proveedor." },
    { icon: Eye, t: "Decisiones sin datos", d: "No hay tableros confiables y los reportes llegan tarde y desalineados." },
  ];
  return (
    <section id="problemas" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">El problema real</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            La mayoría de PYMEs no necesita más tecnología. Necesita dirección.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            Estos son los frenos tecnológicos más comunes que limitan crecimiento, productividad y rentabilidad en empresas en Colombia.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="group bg-white rounded-2xl p-6 shadow-card border border-border/60 hover:border-tech-cyan/50 hover:-translate-y-1 transition"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-tech grid place-items-center text-white shadow-card">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display font-bold text-base text-brand-navy">{t}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl p-8 bg-gradient-tech text-white shadow-elev flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display font-semibold text-xl leading-snug max-w-2xl">
            "Compramos software, pero seguimos haciendo lo mismo, igual de lento."
          </p>
          <a
            href="#madurez"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-tech-cyan text-brand-navy-deep px-6 py-3 font-semibold shadow-glow hover:scale-[1.02] transition"
          >
            Mide tu madurez →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── VALUE ───────────────────────── */
function CTOValue() {
  const pillars = [
    { icon: Target, t: "Diagnosticamos", d: "Mapa real de sistemas, procesos, datos y brechas tecnológicas con visión de negocio." },
    { icon: CircuitBoard, t: "Diseñamos", d: "Arquitectura, roadmap y prioridades alineadas a crecimiento, eficiencia y seguridad." },
    { icon: Rocket, t: "Implementamos", d: "Acompañamos la ejecución con proveedores, equipos internos y métricas de adopción." },
  ];
  return (
    <section id="valor" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Propuesta de valor</div>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
              Tecnología que mueve el negocio, no que lo complica.
            </h2>
            <p className="mt-5 text-foreground/70 leading-relaxed text-lg">
              SSOLIT actúa como su área de tecnología estratégica. Diagnosticamos, diseñamos e
              implementamos soluciones para mejorar productividad, seguridad y crecimiento, conectando
              cada decisión técnica con un resultado de negocio medible.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Roadmap tecnológico ejecutivo a 6–12 meses",
                "Decisiones basadas en datos confiables",
                "Adopción real de IA y automatización",
                "Seguridad y continuidad operativa",
              ].map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-foreground/75">
                  <CheckCircle2 className="h-5 w-5 text-tech-cyan-deep shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-5">
            {pillars.map(({ icon: Icon, t, d }) => (
              <div
                key={t}
                className="rounded-2xl p-6 bg-brand-mist border border-border/60 shadow-card hover:-translate-y-1 transition"
              >
                <div className="h-11 w-11 rounded-xl bg-gradient-cyan grid place-items-center text-brand-navy-deep shadow-card">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display font-bold text-brand-navy text-lg">{t}</h3>
                <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── SERVICES ───────────────────────── */
function CTOServices() {
  const services = [
    { icon: Sparkles, t: "Transformación digital", d: "Estrategia integral para llevar la operación al siguiente nivel digital." },
    { icon: BrainCircuit, t: "Adopción de IA", d: "Casos de uso priorizados, pilotos y despliegue de IA con foco en ROI." },
    { icon: Workflow, t: "Automatización de procesos", d: "RPA, workflows y orquestación para liberar capacidad del equipo." },
    { icon: Cloud, t: "Migración a la nube", d: "Estrategia cloud, selección de proveedor y migración por fases." },
    { icon: Server, t: "Edge computing", d: "Computación de borde para operaciones distribuidas y de baja latencia." },
    { icon: Layers, t: "Arquitectura empresarial", d: "Diseño de arquitectura tecnológica escalable, segura y mantenible." },
    { icon: Network, t: "Integración de sistemas", d: "ERP, CRM, facturación y operación conversando en una sola fuente de verdad." },
    { icon: ShieldCheck, t: "Ciberseguridad básica", d: "Controles, políticas y plan de continuidad operativa para PYMEs." },
    { icon: LineChart, t: "Analítica y tableros", d: "Datos confiables, KPIs ejecutivos y tableros para decidir con evidencia." },
    { icon: Settings2, t: "Soluciones a la medida", d: "Diseño e implementación de soluciones tecnológicas específicas para su negocio." },
  ];
  return (
    <section id="servicios" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Servicios</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Capacidades de un área de tecnología completa, en modelo fraccional.
          </h2>
        </div>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="bg-white rounded-2xl p-6 shadow-card border border-border/60 hover:border-tech-cyan/50 hover:-translate-y-1 transition"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-tech grid place-items-center text-white shadow-card">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display font-bold text-brand-navy text-lg">{t}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── MATURITY TOOL ───────────────────────── */
const QUESTIONS = [
  "¿Tus procesos críticos están automatizados?",
  "¿Usas datos para tomar decisiones?",
  "¿Tienes sistemas integrados?",
  "¿Tu empresa usa IA de forma práctica?",
  "¿Tu infraestructura está en la nube o preparada para escalar?",
  "¿Tienes controles de seguridad tecnológica?",
];

function CTOMaturity() {
  const [scores, setScores] = useState<number[]>(Array(QUESTIONS.length).fill(3));
  const total = useMemo(() => scores.reduce((a, b) => a + b, 0), [scores]);

  const level = total <= 10
    ? { label: "Nivel inicial", color: "text-amber-600", bar: "bg-amber-500", desc: "Su empresa tiene una base limitada. Hay alto potencial de mejora con foco en procesos, datos y seguridad básica." }
    : total <= 20
      ? { label: "Nivel en desarrollo", color: "text-tech-cyan-deep", bar: "bg-tech-cyan", desc: "Hay avances tecnológicos importantes. El siguiente paso es integrar sistemas y consolidar gobierno de datos." }
      : { label: "Nivel estratégico", color: "text-brand-green-deep", bar: "bg-brand-green", desc: "Excelente base. Es momento de escalar con IA aplicada, automatización avanzada y arquitectura empresarial." };

  return (
    <section id="madurez" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Herramienta interactiva</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Evalúa tu madurez tecnológica en 3 minutos.
          </h2>
          <p className="mt-5 text-foreground/70 leading-relaxed text-lg">
            Responda con honestidad cada pregunta en una escala de <strong>1 (nada)</strong> a <strong>5 (totalmente)</strong>. Reciba un nivel de madurez y una recomendación inicial.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-brand-mist rounded-3xl p-7 sm:p-9 border border-border/60 shadow-card space-y-6">
            {QUESTIONS.map((q, i) => (
              <div key={q}>
                <div className="flex items-start justify-between gap-4">
                  <label className="text-sm font-semibold text-brand-navy leading-snug">{i + 1}. {q}</label>
                  <span className="font-display font-bold text-tech-cyan-deep text-lg shrink-0">{scores[i]}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={scores[i]}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setScores((prev) => prev.map((s, idx) => (idx === i ? v : s)));
                  }}
                  className="mt-3 w-full accent-tech-cyan-deep"
                />
                <div className="flex justify-between text-[10px] uppercase tracking-wider text-foreground/50 mt-1">
                  <span>Nada</span><span>Poco</span><span>Medio</span><span>Bastante</span><span>Totalmente</span>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl p-7 sm:p-8 bg-gradient-tech text-white shadow-elev sticky top-24">
              <div className="text-[10px] uppercase tracking-[0.22em] text-tech-cyan font-bold">Resultado</div>
              <div className="mt-3 flex items-end gap-3">
                <div className="font-display font-extrabold text-6xl leading-none">{total}</div>
                <div className="text-sm text-white/70 pb-1">/ 30</div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden">
                <div className={`h-full ${level.bar}`} style={{ width: `${(total / 30) * 100}%` }} />
              </div>
              <div className={`mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs uppercase tracking-wider font-bold`}>
                <span className="h-1.5 w-1.5 rounded-full bg-tech-cyan" />
                {level.label}
              </div>
              <p className="mt-5 text-sm text-white/80 leading-relaxed">{level.desc}</p>
              <a
                href="#contacto"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tech-cyan text-brand-navy-deep px-6 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition"
              >
                Recibe tu diagnóstico con Carlos García <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-[11px] text-white/60 text-center">
                Sesión gratuita de 30 minutos. Sin compromiso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── BENEFITS ───────────────────────── */
function CTOBenefits() {
  const benefits = [
    { icon: Target, t: "Claridad estratégica" },
    { icon: TrendingUp, t: "Reducción de costos operativos" },
    { icon: Zap, t: "Mayor productividad" },
    { icon: Sparkles, t: "Mejor experiencia del cliente" },
    { icon: Workflow, t: "Procesos más ágiles" },
    { icon: Rocket, t: "Escalabilidad" },
    { icon: LineChart, t: "Decisiones basadas en datos" },
    { icon: ShieldCheck, t: "Ventaja competitiva" },
  ];
  return (
    <section id="beneficios" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Beneficios</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Lo que cambia cuando la tecnología tiene dirección.
          </h2>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(({ icon: Icon, t }) => (
            <div
              key={t}
              className="bg-white rounded-2xl p-6 shadow-card border border-border/60 hover:border-tech-cyan/50 hover:-translate-y-1 transition"
            >
              <Icon className="h-6 w-6 text-tech-cyan-deep" />
              <div className="mt-4 font-display font-bold text-brand-navy">{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── METHODOLOGY ───────────────────────── */
function CTOMethodology() {
  const steps = [
    { n: "01", t: "Diagnóstico", d: "Evaluación 360º de procesos, sistemas, datos, IA y seguridad." },
    { n: "02", t: "Estrategia", d: "Definición del norte tecnológico alineado al plan de negocio." },
    { n: "03", t: "Roadmap", d: "Plan ejecutivo por trimestres, con prioridades, costos y métricas." },
    { n: "04", t: "Implementación", d: "Acompañamiento técnico, gobierno y gestión de proveedores." },
    { n: "05", t: "Optimización continua", d: "Iteración trimestral con KPIs de adopción, valor y eficiencia." },
  ];
  return (
    <section id="metodologia" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Metodología</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Un proceso ejecutivo de 5 etapas, replicable y medible.
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-5 gap-5 relative">
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative bg-brand-mist rounded-2xl p-6 border border-border/60 shadow-card hover:border-tech-cyan/50 hover:-translate-y-1 transition"
            >
              <div className="font-display font-extrabold text-3xl text-tech-cyan-deep">{s.n}</div>
              <div className="mt-2 font-display font-bold text-brand-navy">{s.t}</div>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CARLOS GARCÍA ───────────────────────── */
function CTOCarlos() {
  return (
    <section id="carlos" className="py-24 bg-gradient-tech text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.78_0.14_210/0.20),transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4">
          <div className="relative mx-auto max-w-xs">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-cyan opacity-30 blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-white/[0.04] shadow-elev">
              <img src={carlos} alt="Carlos García — CTO Fractional SSOLIT" className="w-full h-auto" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan font-bold">Quién acompaña</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
            Carlos García<br />
            <span className="text-transparent bg-clip-text bg-gradient-cyan">CTO Fractional · SSOLIT</span>
          </h2>
          <p className="mt-6 text-lg text-white/80 leading-relaxed font-light">
            Estratega tecnológico con foco en PYMEs en crecimiento. Conecta tecnología, negocio y
            personas para convertir la inversión digital en resultados medibles: productividad, datos
            confiables, IA aplicada y seguridad operativa.
          </p>
          <div className="mt-8 grid sm:grid-cols-3 gap-4 max-w-2xl">
            {[
              { k: "Tecnología", v: "alineada al negocio" },
              { k: "IA aplicada", v: "con casos de uso reales" },
              { k: "Roadmap", v: "ejecutivo y rentable" },
            ].map((b) => (
              <div key={b.k} className="border-l-2 border-tech-cyan/60 pl-3">
                <div className="font-display font-bold">{b.k}</div>
                <div className="text-xs text-white/60 mt-1">{b.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── USE CASES ───────────────────────── */
function CTOUseCases() {
  const cases = [
    { icon: Workflow, t: "Empresa que automatiza operaciones", d: "Workflows y RPA reducen 40% del tiempo en procesos administrativos críticos." },
    { icon: Cloud, t: "Negocio que migra a la nube", d: "Infraestructura escalable, costos controlados y continuidad operativa garantizada." },
    { icon: BrainCircuit, t: "PYME que adopta IA en atención al cliente", d: "Asistentes inteligentes que responden 24/7 y liberan al equipo para casos de alto valor." },
    { icon: Network, t: "Organización que integra sus sistemas", d: "ERP, CRM y facturación conversando: una sola fuente de verdad para decidir." },
  ];
  return (
    <section id="casos" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Casos de uso</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Cómo se ve la tecnología cuando empieza a producir resultados.
          </h2>
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {cases.map(({ icon: Icon, t, d }) => (
            <div
              key={t}
              className="bg-white rounded-2xl p-7 shadow-card border border-border/60 hover:border-tech-cyan/50 hover:-translate-y-1 transition flex gap-5 items-start"
            >
              <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-tech grid place-items-center text-white shadow-card">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-brand-navy text-lg">{t}</h3>
                <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FORM ───────────────────────── */
const formSchema = z.object({
  nombre: z.string().trim().min(2, "Ingrese su nombre").max(100),
  empresa: z.string().trim().min(2, "Ingrese su empresa").max(120),
  correo: z.string().trim().email("Correo inválido").max(160),
  telefono: z.string().trim().min(7, "Teléfono inválido").max(20),
  reto: z.string().trim().min(5, "Cuéntenos su reto").max(500),
});

function CTOLeadForm() {
  const [loading, setLoading] = useState(false);
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = formSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Mensaje recibido. Carlos García lo contactará pronto.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  }
  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="text-xs uppercase tracking-[0.25em] text-tech-cyan-deep font-bold">Hablemos</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Conversemos sobre la tecnología que su negocio realmente necesita.
          </h2>
          <p className="mt-5 text-foreground/70 leading-relaxed">
            Cuéntenos brevemente su contexto. Carlos García y el equipo de SSOLIT le contactarán para una sesión exploratoria sin compromiso.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Contacto en menos de 24 horas hábiles",
              "Sesión exploratoria de 30 minutos sin costo",
              "Confidencialidad total sobre la información",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground/75">
                <CheckCircle2 className="h-5 w-5 text-tech-cyan-deep shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-brand-mist border border-border/60 p-6 shadow-card">
            <div className="text-xs uppercase tracking-wider text-tech-cyan-deep font-bold">Línea estratégica</div>
            <div className="font-display font-bold text-brand-navy mt-1 text-lg">CTO Fractional</div>
            <div className="text-sm text-foreground/60 mt-1">Dirección tecnológica estratégica · SSOLIT</div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-7 bg-brand-mist rounded-3xl shadow-elev p-7 sm:p-9 border border-border/60 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field name="nombre" label="Nombre completo" />
            <Field name="empresa" label="Empresa" />
            <Field name="correo" label="Correo corporativo" type="email" />
            <Field name="telefono" label="Teléfono" type="tel" />
            <div className="sm:col-span-2">
              <Label>Principal reto tecnológico hoy</Label>
              <textarea
                name="reto"
                rows={4}
                placeholder="Integración, datos, IA, automatización, nube, seguridad…"
                className="mt-1.5 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-tech-cyan/40 focus:border-tech-cyan"
              />
            </div>
          </div>
          <button
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-tech text-white px-7 py-4 font-semibold shadow-card hover:shadow-glow transition disabled:opacity-60"
          >
            {loading ? "Enviando…" : "Solicitar conversación con SSOLIT →"}
          </button>
          <p className="text-xs text-foreground/50 text-center">
            Sus datos se usan únicamente para fines de contacto comercial. Tratamiento confidencial.
          </p>
        </form>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold uppercase tracking-wider text-brand-navy">{children}</label>;
}
function Field({ name, label, type = "text", className = "" }: { name: string; label: string; type?: string; className?: string }) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        className="mt-1.5 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-tech-cyan/40 focus:border-tech-cyan"
      />
    </div>
  );
}

/* ───────────────────────── FINAL CTA ───────────────────────── */
function CTOFinalCTA() {
  return (
    <section className="py-24 bg-brand-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.78_0.14_210/0.25),transparent_70%)]" />
      <div className="relative mx-auto max-w-4xl px-5 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/85 backdrop-blur">
          <Cpu className="h-3 w-3 text-tech-cyan" />
          CTO Fractional · SSOLIT
        </div>
        <h2 className="mt-6 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
          Convierta la tecnología en el motor de crecimiento de su empresa.
        </h2>
        <p className="mt-5 text-white/75 text-lg leading-relaxed max-w-2xl mx-auto">
          Una sesión estratégica con Carlos García puede cambiar la dirección tecnológica de su negocio.
        </p>
        <a
          href="#contacto"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-tech-cyan text-brand-navy-deep px-8 py-4 font-semibold shadow-glow hover:scale-[1.02] transition"
        >
          Agendar sesión estratégica <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

/* ───────────────────────── FOOTER ───────────────────────── */
function CTOFooter() {
  return (
    <footer className="bg-brand-navy-deep text-white/70 py-12 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="font-display font-extrabold text-white text-lg">SSOLIT</div>
          <p className="mt-3 text-sm leading-relaxed">
            CTO Fractional para PYMEs en Colombia. Estrategia tecnológica que produce resultados de negocio.
          </p>
        </div>
        <div className="text-sm">
          <div className="text-[11px] uppercase tracking-wider text-tech-cyan font-bold">Servicios</div>
          <ul className="mt-3 space-y-1.5">
            <li>Transformación digital</li>
            <li>Adopción de IA</li>
            <li>Automatización de procesos</li>
            <li>Migración a la nube</li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="text-[11px] uppercase tracking-wider text-tech-cyan font-bold">Otras líneas</div>
          <ul className="mt-3 space-y-1.5">
            <li><a href="/cfo" className="hover:text-white transition">CFO Fractional · PROGRESIVA</a></li>
            <li><a href="#contacto" className="hover:text-white transition">Contacto</a></li>
          </ul>
        </div>
      </div>
      <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} SSOLIT · Todos los derechos reservados.
      </div>
    </footer>
  );
}
