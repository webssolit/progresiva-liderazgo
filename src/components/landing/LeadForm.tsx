import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const schema = z.object({
  nombre: z.string().trim().min(2, "Ingrese su nombre").max(100),
  empresa: z.string().trim().min(2, "Ingrese su empresa").max(120),
  cargo: z.string().trim().min(2, "Ingrese su cargo").max(80),
  whatsapp: z.string().trim().min(7, "WhatsApp inválido").max(20),
  correo: z.string().trim().email("Correo inválido").max(160),
  empleados: z.string().min(1, "Seleccione una opción"),
  reto: z.string().trim().min(5, "Cuéntenos su reto").max(500),
});

const promises = [
  "Contacto en menos de 24 horas hábiles",
  "Sesión exploratoria de 30 minutos sin costo",
  "Confidencialidad total sobre la información",
];

export function LeadForm() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Mensaje recibido. Un asesor de PROGRESIVA le contactará pronto.");
      (e.target as HTMLFormElement).reset();
    }, 700);
  }

  return (
    <section id="contacto" className="py-24 bg-brand-mist">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Hablemos</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Una conversación puede cambiar la dirección financiera de su empresa.
          </h2>
          <p className="mt-5 text-foreground/70 leading-relaxed">
            Cuéntenos brevemente su contexto. Un consultor senior de PROGRESIVA le contactará para una sesión exploratoria sin compromiso.
          </p>
          <ul className="mt-8 space-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground/75">
                <CheckCircle2 className="h-5 w-5 text-brand-green-deep shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-white border border-border/60 p-6 shadow-card">
            <div className="text-xs uppercase tracking-wider text-brand-green-deep font-bold">Línea estratégica</div>
            <div className="font-display font-bold text-brand-navy mt-1 text-lg">CFO Fraccional</div>
            <div className="text-sm text-foreground/60 mt-1">Dirección financiera estratégica · PROGRESIVA</div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-7 bg-white rounded-3xl shadow-elev p-7 sm:p-9 border border-border/60 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field name="nombre" label="Nombre completo" />
            <Field name="empresa" label="Empresa" />
            <Field name="cargo" label="Cargo" />
            <Field name="whatsapp" label="WhatsApp" type="tel" />
            <Field name="correo" label="Correo corporativo" type="email" className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <Label>Tamaño de la empresa</Label>
              <select name="empleados" defaultValue="" className="mt-1.5 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green">
                <option value="" disabled>Seleccione…</option>
                <option>1 – 10 colaboradores</option>
                <option>11 – 50 colaboradores</option>
                <option>51 – 200 colaboradores</option>
                <option>+200 colaboradores</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label>Principal reto financiero hoy</Label>
              <textarea name="reto" rows={3} className="mt-1.5 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green" placeholder="Caja, rentabilidad, crecimiento, decisiones…" />
            </div>
          </div>
          <button disabled={loading} className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand text-white px-7 py-4 font-semibold shadow-card hover:shadow-glow transition disabled:opacity-60">
            {loading ? "Enviando…" : "Solicitar conversación con PROGRESIVA →"}
          </button>
          <p className="text-xs text-foreground/50 text-center">Sus datos se usan únicamente para fines de contacto comercial. Tratamiento confidencial.</p>
        </form>
      </div>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-xs font-semibold uppercase tracking-wider text-brand-navy">{children}</label>;
}

function Field({ name, label, type = "text", className = "" }: { name: string; label: string; type?: string; className?: string }) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input name={name} type={type} className="mt-1.5 w-full rounded-xl border border-input bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/40 focus:border-brand-green" />
    </div>
  );
}
