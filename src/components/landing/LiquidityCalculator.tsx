import { useMemo, useState } from "react";
import { Calculator, Wallet, TrendingUp, AlertTriangle, CheckCircle2, Info, ArrowRight, RotateCcw } from "lucide-react";

type Field = {
  key: "cash" | "receivables" | "monthlyCosts" | "monthlySales" | "collectionDays";
  label: string;
  hint: string;
  prefix?: string;
  suffix?: string;
  step: number;
  min: number;
  max: number;
};

const fields: Field[] = [
  {
    key: "cash",
    label: "Caja disponible hoy",
    hint: "Dinero líquido en bancos y caja, sin contar inversiones a largo plazo.",
    prefix: "$",
    step: 1_000_000,
    min: 0,
    max: 2_000_000_000,
  },
  {
    key: "receivables",
    label: "Cartera por cobrar",
    hint: "Total de facturas emitidas pendientes de pago por sus clientes.",
    prefix: "$",
    step: 1_000_000,
    min: 0,
    max: 5_000_000_000,
  },
  {
    key: "monthlyCosts",
    label: "Costos y gastos fijos mensuales",
    hint: "Nómina, arriendos, servicios, impuestos recurrentes y gastos operativos.",
    prefix: "$",
    step: 1_000_000,
    min: 0,
    max: 1_000_000_000,
  },
  {
    key: "monthlySales",
    label: "Ventas promedio mensuales",
    hint: "Facturación promedio del último trimestre.",
    prefix: "$",
    step: 1_000_000,
    min: 0,
    max: 5_000_000_000,
  },
  {
    key: "collectionDays",
    label: "Días promedio de cobro",
    hint: "Días que tardan sus clientes en pagar las facturas (rotación de cartera).",
    suffix: "días",
    step: 5,
    min: 0,
    max: 180,
  },
];

const initial = {
  cash: 80_000_000,
  receivables: 250_000_000,
  monthlyCosts: 120_000_000,
  monthlySales: 200_000_000,
  collectionDays: 75,
};

const fmt = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(
    Math.max(0, Math.round(n)),
  );

export function LiquidityCalculator() {
  const [v, setV] = useState(initial);

  const result = useMemo(() => {
    const runwayMonths = v.monthlyCosts > 0 ? v.cash / v.monthlyCosts : 0;
    const dailyCost = v.monthlyCosts / 30;
    const trappedCash = (v.collectionDays / 30) * v.monthlySales;
    const liquidityGap = Math.max(0, v.monthlyCosts - v.cash);
    const factoringSuggested = Math.min(v.receivables * 0.85, Math.max(liquidityGap, trappedCash * 0.5));
    const healthScore = Math.min(
      100,
      Math.round(
        (Math.min(runwayMonths, 6) / 6) * 60 +
          (1 - Math.min(v.collectionDays, 120) / 120) * 40,
      ),
    );

    let level: "critico" | "ajustado" | "saludable";
    if (runwayMonths < 1 || healthScore < 35) level = "critico";
    else if (runwayMonths < 3 || healthScore < 65) level = "ajustado";
    else level = "saludable";

    return { runwayMonths, dailyCost, trappedCash, liquidityGap, factoringSuggested, healthScore, level };
  }, [v]);

  const levelStyles = {
    critico: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700", icon: AlertTriangle, label: "Liquidez crítica" },
    ajustado: { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", icon: AlertTriangle, label: "Liquidez ajustada" },
    saludable: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", icon: CheckCircle2, label: "Liquidez saludable" },
  }[result.level];

  const LevelIcon = levelStyles.icon;

  return (
    <section id="calculadora" className="py-24 bg-gradient-to-b from-white to-brand-mist">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-green/15 text-brand-green-deep px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider">
            <Calculator className="h-3.5 w-3.5" /> Herramienta gratuita
          </div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Calculadora de <span className="text-brand-green-deep">liquidez empresarial</span>.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            Descubra en menos de 60 segundos cuántos meses puede operar su empresa con la caja actual, cuánto dinero tiene atrapado en cartera y cuánta liquidez podría liberar con factoring.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-5 gap-6 lg:gap-8 items-start">
          {/* Inputs */}
          <div className="lg:col-span-3 rounded-3xl bg-white border border-border/70 shadow-card p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-xl text-brand-navy">Sus cifras</h3>
                <p className="mt-1 text-sm text-foreground/60">
                  Ingrese montos aproximados en pesos colombianos. Los datos no se guardan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setV(initial)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy/70 hover:text-brand-green-deep transition"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reiniciar
              </button>
            </div>

            <ol className="mt-7 space-y-6">
              {fields.map((f, i) => (
                <li key={f.key}>
                  <div className="flex items-baseline justify-between gap-3">
                    <label className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
                      <span className="h-5 w-5 rounded-full bg-brand-mist grid place-items-center text-[10px] font-bold text-brand-green-deep">
                        {i + 1}
                      </span>
                      {f.label}
                    </label>
                    <span className="text-sm font-bold text-brand-green-deep tabular-nums">
                      {f.prefix === "$" ? fmt(v[f.key]) : `${v[f.key]} ${f.suffix ?? ""}`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={f.min}
                    max={f.max}
                    step={f.step}
                    value={v[f.key]}
                    onChange={(e) => setV({ ...v, [f.key]: Number(e.target.value) })}
                    className="mt-3 w-full accent-brand-green-deep cursor-pointer"
                    aria-label={f.label}
                  />
                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-foreground/55 leading-relaxed">
                    <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" /> {f.hint}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-4 lg:sticky lg:top-24">
            <div className={`rounded-3xl border p-6 ${levelStyles.bg} ${levelStyles.border}`}>
              <div className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${levelStyles.text}`}>
                <LevelIcon className="h-4 w-4" /> {levelStyles.label}
              </div>
              <div className="mt-4 flex items-end gap-2">
                <div className="font-display font-extrabold text-5xl text-brand-navy tabular-nums">
                  {result.runwayMonths.toFixed(1)}
                </div>
                <div className="pb-2 text-sm font-semibold text-foreground/70">meses de operación</div>
              </div>
              <p className="mt-2 text-xs text-foreground/65 leading-relaxed">
                Tiempo que su caja actual cubre los gastos fijos sin nuevos ingresos.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-white/70 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    result.level === "critico" ? "bg-red-500" : result.level === "ajustado" ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                  style={{ width: `${result.healthScore}%` }}
                />
              </div>
              <div className="mt-1.5 text-[11px] font-semibold text-foreground/60 text-right">
                Salud financiera: {result.healthScore}/100
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-border/70 p-5 shadow-card">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy/60">
                <Wallet className="h-3.5 w-3.5" /> Caja atrapada en cartera
              </div>
              <div className="mt-2 font-display font-bold text-2xl text-brand-navy tabular-nums">
                {fmt(result.trappedCash)}
              </div>
              <p className="mt-1 text-xs text-foreground/60 leading-relaxed">
                Dinero ya facturado que aún no llega a su caja.
              </p>
            </div>

            <div className="rounded-2xl bg-brand-navy text-white p-5 shadow-elev">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green">
                <TrendingUp className="h-3.5 w-3.5" /> Liquidez liberable con factoring
              </div>
              <div className="mt-2 font-display font-extrabold text-3xl text-white tabular-nums">
                {fmt(result.factoringSuggested)}
              </div>
              <p className="mt-1.5 text-xs text-white/70 leading-relaxed">
                Estimación conservadora de caja que podría liberar anticipando cartera.
              </p>
              <a
                href="#contacto"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-green text-brand-navy-deep px-4 py-2 text-sm font-bold hover:scale-[1.02] transition"
              >
                Hablar con un CFO Fraccional <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-xs text-foreground/55 leading-relaxed">
          <strong className="text-brand-navy/80">Aviso:</strong> esta calculadora ofrece una estimación referencial y no reemplaza un diagnóstico financiero formal. Los resultados dependen de la calidad de los datos ingresados.
        </p>
      </div>
    </section>
  );
}
