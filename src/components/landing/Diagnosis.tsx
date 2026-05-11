import { ShieldCheck, Target, Sparkles, Compass, BarChart3, ExternalLink } from "lucide-react";

const benefits = [
  { icon: Compass, t: "Visión integral del negocio" },
  { icon: BarChart3, t: "Lectura financiera y operativa" },
  { icon: ShieldCheck, t: "Identificación de riesgos ocultos" },
  { icon: Target, t: "Prioridades estratégicas claras" },
  { icon: Sparkles, t: "Recomendaciones accionables" },
];

export function Diagnosis() {
  return (
    <section id="diagnostico" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Punto de entrada</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Antes de dirigir, <span className="text-brand-green-deep">entendamos dónde está</span> realmente la empresa.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            El Diagnóstico Empresarial de PROGRESIVA es el primer paso del CFO Fraccional. En una sesión estructurada identificamos riesgos, fugas, prioridades y la forma correcta de acompañar la dirección financiera.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://progresiva.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-7 py-3.5 font-semibold shadow-card hover:shadow-glow transition">
              Iniciar diagnóstico empresarial <ExternalLink className="h-4 w-4" />
            </a>
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-7 py-3.5 font-semibold text-brand-navy hover:border-brand-green/60 transition">
              Hablar con un asesor
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-3xl bg-gradient-accent/20 blur-2xl" />
          <div className="relative bg-white rounded-3xl p-8 shadow-elev border border-border/60">
            <div className="flex items-center justify-between pb-5 border-b border-border/60">
              <div>
                <div className="text-xs uppercase tracking-wider text-brand-green-deep font-bold">Reporte ejecutivo</div>
                <div className="font-display font-bold text-brand-navy mt-1">Diagnóstico 360°</div>
              </div>
              <div className="h-12 w-12 rounded-xl bg-gradient-brand grid place-items-center text-white shadow-card">
                <BarChart3 className="h-6 w-6" />
              </div>
            </div>
            <ul className="mt-6 space-y-4">
              {benefits.map(({ icon: Icon, t }) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-lg bg-brand-mist grid place-items-center text-brand-green-deep">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-foreground/80 font-medium">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl bg-brand-mist border border-border/60 p-4 text-sm text-foreground/70">
              Punto de entrada al servicio de <span className="text-brand-navy font-semibold">CFO Fraccional</span>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
