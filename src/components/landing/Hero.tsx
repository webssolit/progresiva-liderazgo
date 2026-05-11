import { ArrowRight, LineChart, ShieldCheck, Sparkles } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-28 lg:pt-36 pb-24 overflow-hidden bg-gradient-hero text-white">
      <img src={heroBg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-screen" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.68_0.18_145/0.22),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.40_0.13_200/0.35),transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-white/85 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse" />
            Liderazgo Ejecutivo Fraccional · CFO
          </div>
          <h1 className="mt-6 font-display font-extrabold leading-[1.04] text-4xl sm:text-5xl lg:text-[64px]">
            Dirección financiera estratégica<br />
            <span className="text-transparent bg-clip-text bg-gradient-accent">para empresas que necesitan crecer con claridad.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl leading-relaxed font-light">
            No necesita un director financiero a tiempo completo.
            <span className="text-white font-medium"> Pero sí necesita dirección financiera.</span> Acceda a un CFO Fraccional que toma su empresa de la intuición a las decisiones con información.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="https://progresiva.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-7 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition">
              Agendar diagnóstico <ArrowRight className="h-4 w-4" />
            </a>
            <a href="https://progresiva.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/[0.1] transition">
              Solicitar evaluación financiera
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-5 max-w-xl">
            {[
              { icon: LineChart, k: "Claridad", v: "financiera ejecutiva" },
              { icon: ShieldCheck, k: "Control", v: "del crecimiento" },
              { icon: Sparkles, k: "Estrategia", v: "sin estructura corporativa" },
            ].map(({ icon: Icon, k, v }) => (
              <div key={k} className="border-l-2 border-brand-green/60 pl-3">
                <Icon className="h-4 w-4 text-brand-green mb-2" />
                <div className="font-display font-bold text-base text-white">{k}</div>
                <div className="text-xs text-white/60 leading-tight mt-1">{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}

function DashboardMock() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="absolute -inset-6 rounded-3xl bg-gradient-accent opacity-25 blur-3xl" />
      <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 shadow-elev">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-brand-green font-bold">CFO Dashboard</div>
            <div className="font-display font-bold text-white text-sm mt-0.5">Salud financiera</div>
          </div>
          <div className="text-[10px] text-white/50">Q2 · 2026</div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { l: "Margen", v: "24.6%", t: "+3.1pt" },
            { l: "Caja proyectada", v: "92 días", t: "+18d" },
            { l: "Punto equilibrio", v: "$ 412M", t: "−7%" },
            { l: "EBITDA", v: "$ 186M", t: "+12%" },
          ].map((k) => (
            <div key={k.l} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
              <div className="text-[10px] uppercase tracking-wider text-white/50">{k.l}</div>
              <div className="font-display font-bold text-white text-lg mt-1">{k.v}</div>
              <div className="text-[10px] text-brand-green mt-0.5">{k.t}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <div className="text-[10px] uppercase tracking-wider text-white/50">Flujo de caja · 6m</div>
            <div className="text-[10px] text-brand-green">Proyección</div>
          </div>
          <svg viewBox="0 0 200 60" className="mt-2 w-full h-14">
            <defs>
              <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.68 0.18 145)" stopOpacity="0.5" />
                <stop offset="100%" stopColor="oklch(0.68 0.18 145)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0,45 L30,40 L60,42 L90,30 L120,28 L150,18 L180,14 L200,10 L200,60 L0,60 Z" fill="url(#g)" />
            <path d="M0,45 L30,40 L60,42 L90,30 L120,28 L150,18 L180,14 L200,10" fill="none" stroke="oklch(0.78 0.15 165)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white text-brand-navy p-3.5 shadow-card max-w-[210px] hidden sm:block border border-border/60">
        <div className="text-[10px] uppercase tracking-wider text-brand-green-deep font-bold">Decisión ejecutiva</div>
        <div className="font-display font-semibold mt-1 leading-snug text-sm">"El CFO no registra. Dirige."</div>
      </div>
    </div>
  );
}
