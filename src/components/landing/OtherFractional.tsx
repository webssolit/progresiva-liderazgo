import { Cpu, Users2, ArrowUpRight } from "lucide-react";

const leaders = [
  {
    icon: Cpu,
    code: "CTO",
    t: "CTO Fraccional",
    d: "Dirección de tecnología, arquitectura, datos y adopción de IA — sin sumar una estructura técnica completa.",
    status: "Próximamente",
  },
  {
    icon: Users2,
    code: "CPO",
    t: "CPO Fraccional",
    d: "Liderazgo de personas, cultura, talento y desempeño para empresas que crecen y necesitan estructura.",
    status: "Próximamente",
  },
];

export function OtherFractional() {
  return (
    <section id="otros-lideres" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Liderazgo Ejecutivo Fraccional</div>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
              Otros líderes fraccionales <span className="text-brand-green-deep">que vienen.</span>
            </h2>
          </div>
          <p className="text-foreground/70 max-w-md leading-relaxed">
            El CFO es el primero. Pronto, una familia de líderes ejecutivos fraccionales para acompañar el crecimiento integral de su empresa.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-gradient-brand text-white p-8 shadow-elev relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-green/20 blur-2xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-3 py-1 text-[10px] font-bold uppercase tracking-wider">Disponible</div>
              <div className="mt-5 font-display font-extrabold text-5xl tracking-tight">CFO</div>
              <h3 className="mt-2 font-display font-bold text-2xl">CFO Fraccional</h3>
              <p className="mt-3 text-white/80 leading-relaxed text-sm">Dirección financiera estratégica, proyección, control y rentabilidad para empresas en crecimiento.</p>
              <a href="#contacto" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-brand-navy px-5 py-2.5 text-sm font-semibold hover:bg-white/90 transition">
                Hablar con un asesor <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {leaders.map(({ icon: Icon, code, t, d, status }) => (
            <div key={code} className="rounded-3xl bg-white border border-border/70 p-8 relative hover:border-brand-green/50 hover:shadow-card transition">
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-xl bg-brand-mist grid place-items-center text-brand-navy">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-foreground/50 border border-border/70 rounded-full px-3 py-1">{status}</span>
              </div>
              <div className="mt-5 font-display font-extrabold text-4xl text-brand-navy/30 tracking-tight">{code}</div>
              <h3 className="mt-1 font-display font-bold text-xl text-brand-navy">{t}</h3>
              <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{d}</p>
              <button disabled className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-brand-mist text-foreground/50 px-5 py-2.5 text-sm font-semibold cursor-not-allowed">
                Próximamente
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
