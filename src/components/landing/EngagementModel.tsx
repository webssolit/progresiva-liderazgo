import { Clock, Users, CalendarRange } from "lucide-react";

const models = [
  {
    icon: Clock,
    tag: "Por horas",
    t: "CFO On-Demand",
    d: "Acompañamiento puntual para decisiones específicas, revisiones o proyectos de alto impacto.",
    bullets: ["Decisiones puntuales", "Revisión de modelos", "Soporte ejecutivo"],
  },
  {
    icon: Users,
    tag: "Por comité",
    t: "CFO en Comité",
    d: "Participación recurrente en su comité directivo o financiero como par estratégico.",
    bullets: ["Comité mensual", "Lectura de KPIs", "Recomendaciones ejecutivas"],
    featured: true,
  },
  {
    icon: CalendarRange,
    tag: "Mensual",
    t: "CFO Fraccional Mensual",
    d: "Dirección financiera continua: KPIs, proyecciones, control y acompañamiento al CEO.",
    bullets: ["Dedicación mensual", "Tablero ejecutivo", "Acompañamiento al CEO"],
  },
];

export function EngagementModel() {
  return (
    <section id="modelo" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Modelo de acompañamiento</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Flexible, ejecutivo, <span className="text-brand-green-deep">a la medida del negocio.</span>
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            Tres formas de incorporar dirección financiera estratégica sin asumir el costo de una vicepresidencia completa.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {models.map(({ icon: Icon, tag, t, d, bullets, featured }) => (
            <div
              key={t}
              className={
                "relative rounded-3xl p-7 border transition " +
                (featured
                  ? "bg-gradient-brand text-white border-transparent shadow-elev"
                  : "bg-white border-border/70 shadow-card hover:border-brand-green/50")
              }
            >
              {featured && (
                <span className="absolute -top-3 left-7 inline-flex items-center rounded-full bg-brand-green text-brand-navy-deep px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  Más solicitado
                </span>
              )}
              <div className={"h-11 w-11 rounded-xl grid place-items-center " + (featured ? "bg-brand-green text-brand-navy-deep" : "bg-brand-mist text-brand-green-deep")}>
                <Icon className="h-5 w-5" />
              </div>
              <div className={"mt-5 text-[10px] uppercase tracking-[0.2em] font-bold " + (featured ? "text-brand-green" : "text-brand-green-deep")}>{tag}</div>
              <h3 className={"mt-1 font-display font-bold text-xl " + (featured ? "text-white" : "text-brand-navy")}>{t}</h3>
              <p className={"mt-3 text-sm leading-relaxed " + (featured ? "text-white/80" : "text-foreground/65")}>{d}</p>
              <ul className="mt-5 space-y-2">
                {bullets.map((b) => (
                  <li key={b} className={"text-sm flex items-center gap-2 " + (featured ? "text-white/85" : "text-foreground/75")}>
                    <span className={"h-1.5 w-1.5 rounded-full " + (featured ? "bg-brand-green" : "bg-brand-green-deep")} />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-foreground/60">
          Todos los modelos parten del <a href="#diagnostico" className="text-brand-green-deep font-semibold underline-offset-4 hover:underline">Diagnóstico Empresarial</a> para definir el alcance correcto.
        </p>
      </div>
    </section>
  );
}
