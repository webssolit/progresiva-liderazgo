import { Wallet, LineChart, Layers, GaugeCircle, Eye, HandshakeIcon, ScanSearch, Compass } from "lucide-react";

const benefits = [
  { icon: Wallet, t: "Flujo de caja proyectado", d: "Visibilidad anticipada de la liquidez del negocio." },
  { icon: LineChart, t: "Rentabilidad real", d: "Identifica qué línea, cliente o servicio realmente deja utilidad." },
  { icon: GaugeCircle, t: "KPIs ejecutivos", d: "Indicadores claros para el comité gerencial." },
  { icon: ScanSearch, t: "Punto de equilibrio", d: "Saber cuánto debe vender realmente para ganar." },
  { icon: Layers, t: "Control del crecimiento", d: "Crecer sin desordenar la operación ni la caja." },
  { icon: Eye, t: "Claridad financiera", d: "Información ejecutiva, no contable: para decidir." },
  { icon: Compass, t: "Decisiones con criterio", d: "Acompañamiento estratégico en momentos clave." },
  { icon: HandshakeIcon, t: "Aliado de dirección", d: "Un par de confianza para el dueño o gerente general." },
];

export function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Beneficios del servicio</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Lo que cambia cuando hay <span className="text-brand-green-deep">dirección financiera</span> real.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            No es más reportes. Es más criterio para decidir, más control sobre la caja y un crecimiento que no destruye rentabilidad.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group rounded-2xl border border-border/70 bg-white p-6 hover:border-brand-green/60 hover:shadow-card transition">
              <div className="h-11 w-11 rounded-xl bg-brand-mist grid place-items-center text-brand-green-deep">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display font-bold text-base text-brand-navy">{t}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
