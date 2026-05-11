import { ArrowRight, MessageCircle, Calendar } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24 bg-brand-navy-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.68_0.18_145/0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl px-5 lg:px-8 text-center">
        <div className="text-xs uppercase tracking-[0.25em] text-brand-green font-bold">El siguiente paso</div>
        <h2 className="mt-5 font-display font-extrabold text-3xl sm:text-5xl leading-tight">
          Las empresas no pierden control de un día para otro.<br />
          <span className="text-transparent bg-clip-text bg-gradient-accent">Lo pierden cuando deciden sin dirección financiera.</span>
        </h2>
        <p className="mt-6 text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
          Conversemos. En 30 minutos identificamos si su empresa necesita un CFO Fraccional — y qué impacto puede tener en los próximos 90 días.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-7 py-3.5 font-semibold shadow-glow hover:scale-[1.02] transition">
            <Calendar className="h-4 w-4" /> Agendar reunión
          </a>
          <a href="https://progresiva.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/[0.1] transition">
            Solicitar diagnóstico <ArrowRight className="h-4 w-4" />
          </a>
          <a href="https://wa.me/573156743829?text=Hola%2C%20quiero%20hablar%20con%20PROGRESIVA%20sobre%20el%20servicio%20de%20CFO%20Fraccional" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] border border-white/20 px-7 py-3.5 font-semibold text-white hover:bg-white/[0.12] transition">
            <MessageCircle className="h-4 w-4" /> Hablar con PROGRESIVA
          </a>
        </div>
      </div>
    </section>
  );
}
