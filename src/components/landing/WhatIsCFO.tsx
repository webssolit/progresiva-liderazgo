import { Compass, TrendingUp, Gauge, Target } from "lucide-react";

const pillars = [
  { icon: Compass, t: "Dirección estratégica", d: "Lleva al negocio de operar a decidir con información financiera." },
  { icon: TrendingUp, t: "Proyección y escenarios", d: "Anticipa caja, márgenes y necesidades de capital antes que sucedan." },
  { icon: Gauge, t: "KPIs y control", d: "Diseña los indicadores que el equipo gerencial debe leer cada semana." },
  { icon: Target, t: "Crecimiento sostenible", d: "Asegura que cada decisión proteja la rentabilidad del negocio." },
];

export function WhatIsCFO() {
  return (
    <section id="que-es" className="py-24 bg-brand-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.68_0.18_145/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green font-bold">¿Qué es un CFO Fraccional?</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
            Un director financiero ejecutivo,<br />
            <span className="text-transparent bg-clip-text bg-gradient-accent">sin la estructura corporativa.</span>
          </h2>
          <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-2xl">
            Es un líder financiero senior que se integra a su empresa por horas, comités o de forma mensual. Aporta visión, criterio y disciplina ejecutiva — pero sin el costo de una vicepresidencia financiera completa.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur p-7 hover:border-brand-green/60 hover:bg-white/[0.06] transition">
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
