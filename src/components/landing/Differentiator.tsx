import { Check, X } from "lucide-react";

const rows = [
  ["Registra operaciones", "Ayuda a tomar decisiones"],
  ["Mira el pasado", "Proyecta el futuro"],
  ["Cumple obligaciones", "Mejora la rentabilidad"],
  ["Entrega reportes", "Genera claridad estratégica"],
  ["Organiza cifras", "Optimiza el negocio"],
];

export function Differentiator() {
  return (
    <section id="diferencial" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Contabilidad vs. Consultoría</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Tener contador no significa tener <span className="text-brand-green-deep">dirección financiera</span>.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-px bg-border rounded-3xl overflow-hidden shadow-card max-w-5xl mx-auto">
          <div className="bg-white p-8">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-foreground/5 grid place-items-center text-foreground/50"><X className="h-5 w-5" /></div>
              <h3 className="font-display font-bold text-lg text-foreground/70">Contabilidad tradicional</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {rows.map((r) => (
                <li key={r[0]} className="text-foreground/60">{r[0]}</li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-brand p-8 text-white">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-brand-green grid place-items-center text-brand-navy-deep"><Check className="h-5 w-5" /></div>
              <h3 className="font-display font-bold text-lg">Consultoría financiera estratégica</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {rows.map((r) => (
                <li key={r[1]} className="font-medium">{r[1]}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center font-display text-xl sm:text-2xl text-brand-navy max-w-3xl mx-auto leading-snug">
          "La diferencia no está en los números. Está en <em className="text-brand-green-deep not-italic">cómo se interpretan</em> para crecer."
        </p>
      </div>
    </section>
  );
}
