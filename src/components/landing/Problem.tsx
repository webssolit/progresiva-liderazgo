import { AlertTriangle, TrendingDown, Wallet, Activity, EyeOff, Gauge, Users, Receipt, Banknote } from "lucide-react";

const items = [
  { icon: TrendingDown, t: "Vendo más, pero tengo menos caja", d: "Los ingresos crecen, pero la liquidez se consume sin explicación clara." },
  { icon: Users, t: "No hay dinero para la nómina", d: "Cada quincena se vuelve una urgencia financiera, no una operación planeada." },
  { icon: Receipt, t: "No hay dinero para pagar el IVA", d: "Las obligaciones tributarias llegan sin caja disponible para cubrirlas." },
  { icon: Activity, t: "Trabajo más y gano menos", d: "Más operación no se traduce en más utilidad para el negocio." },
  { icon: AlertTriangle, t: "No conozco mi punto de equilibrio", d: "Tomo decisiones de precio, costos y volumen sin información." },
  { icon: Wallet, t: "No sé qué línea deja utilidad real", d: "Cargo clientes, productos o servicios que no son rentables sin saberlo." },
  { icon: EyeOff, t: "Crecemos sin estructura financiera", d: "El negocio crece más rápido que la capacidad de dirigirlo." },
  { icon: Gauge, t: "Decido por intuición", d: "Falta información ejecutiva para tomar las decisiones del comité." },
];

export function Problem() {
  return (
    <section id="problema" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">El problema real</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Muchas empresas no fracasan por falta de ventas.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            Fracasan porque crecen sin dirección financiera: no entienden sus márgenes reales, no proyectan la caja y deciden sin información ejecutiva.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="group bg-white rounded-2xl p-7 shadow-card border border-border/60 hover:border-brand-green/50 hover:-translate-y-1 transition">
              <div className="h-12 w-12 rounded-xl bg-gradient-brand grid place-items-center text-white shadow-card">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display font-bold text-lg text-brand-navy">{t}</h3>
              <p className="mt-2 text-sm text-foreground/65 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-brand-green/30 bg-white p-7 shadow-card flex gap-5 items-start">
          <span className="h-12 w-12 shrink-0 rounded-xl bg-brand-mist grid place-items-center text-brand-green-deep">
            <Banknote className="h-6 w-6" />
          </span>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-brand-green-deep">Lectura financiera</div>
            <p className="mt-2 font-display font-bold text-brand-navy text-lg leading-snug">
              Si la nómina o el IVA se vuelven una urgencia mensual, el problema no es la rentabilidad: es la ausencia de una cultura de factoring para gestionar liquidez.
            </p>
            <p className="mt-2 text-sm text-foreground/65 leading-relaxed">
              La cartera está parada mientras las obligaciones corren. Un CFO Fraccional estructura el uso de factoring y otras herramientas para convertir ventas en caja disponible.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-3xl p-8 bg-gradient-brand text-white shadow-elev flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-display font-semibold text-xl leading-snug max-w-2xl">
            "Vendo más pero tengo menos dinero. Siento que el negocio me controla a mí."
          </p>
          <a href="#contacto" className="shrink-0 inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-6 py-3 font-semibold shadow-glow hover:scale-[1.02] transition">
            Quiero entender qué pasa →
          </a>
        </div>
      </div>
    </section>
  );
}
