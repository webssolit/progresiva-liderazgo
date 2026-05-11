const stats = [
  { k: "+30", v: "años de experiencia ejecutiva" },
  { k: "+150", v: "PYMES acompañadas" },
  { k: "24%", v: "mejora promedio en margen" },
  { k: "92d", v: "visibilidad de caja proyectada" },
];

const quotes = [
  {
    q: "Pasamos de revisar contabilidad a tomar decisiones con criterio. Hoy entendemos qué línea de negocio realmente nos deja utilidad.",
    a: "CEO · Empresa de servicios B2B",
  },
  {
    q: "Tener un CFO Fraccional fue la decisión que más liquidez liberó en el último año. Sin contratar una vicepresidencia financiera.",
    a: "Gerente General · PYME industrial",
  },
  {
    q: "Por primera vez tenemos un tablero ejecutivo claro. Las decisiones del comité ya no se toman por intuición.",
    a: "Socio fundador · Compañía familiar",
  },
];

export function Trust() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.v} className="rounded-2xl border border-border/70 bg-brand-mist p-6">
              <div className="font-display font-extrabold text-4xl text-brand-navy">{s.k}</div>
              <div className="mt-2 text-sm text-foreground/65 leading-tight">{s.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <figure key={q.a} className="rounded-2xl border border-border/70 bg-white p-7 shadow-card">
              <div className="text-brand-green-deep font-display font-extrabold text-3xl leading-none">"</div>
              <blockquote className="mt-3 text-foreground/80 leading-relaxed text-[15px]">{q.q}</blockquote>
              <figcaption className="mt-5 text-xs uppercase tracking-wider text-brand-navy font-semibold">{q.a}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-border/70 bg-brand-mist p-8 lg:p-10">
          <div className="text-center text-[11px] uppercase tracking-[0.25em] text-brand-green-deep font-bold">
            Experiencia acompañando organizaciones en sectores como:
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            {[
              "Servicios empresariales",
              "Ingeniería",
              "Construcción",
              "Tecnología",
              "Operación técnica especializada",
              "PYMES en crecimiento",
              "Empresas familiares",
            ].map((s) => (
              <span
                key={s}
                className="rounded-full bg-white border border-border/70 px-5 py-2.5 text-sm font-semibold text-brand-navy shadow-card"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
