import jaime from "@/assets/jaime-lemus.jpg";
import { Quote } from "lucide-react";

export function About() {
  return (
    <section id="quien" className="py-24 bg-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-accent opacity-20 blur-2xl" />
            <img src={jaime} alt="Jaime Lemus, CFO Fraccional PROGRESIVA" loading="lazy" width={1024} height={1280} className="relative rounded-3xl shadow-elev w-full" />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="text-xs uppercase tracking-[0.25em] text-brand-green-deep font-bold">Dirigido por PROGRESIVA</div>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-5xl text-brand-navy leading-tight">
            Una práctica ejecutiva con <span className="text-brand-green-deep">+30 años</span> de criterio empresarial.
          </h2>
          <p className="mt-5 text-lg text-foreground/70 leading-relaxed">
            PROGRESIVA acompaña a empresarios y gerentes generales en las decisiones que definen el futuro de la compañía: rentabilidad, caja, estructura y crecimiento sostenible. La práctica está liderada por <strong className="text-brand-navy">Jaime Lemus</strong>, consultor empresarial senior especializado en dirección financiera estratégica.
          </p>
          <div className="mt-7 rounded-2xl border border-border/70 bg-brand-mist p-5">
            <Quote className="h-5 w-5 text-brand-green-deep" />
            <p className="mt-2 font-display text-lg text-brand-navy leading-snug">
              "Mi trabajo no es darle más reportes. Es ayudarle a decidir con claridad."
            </p>
            <div className="mt-3 text-xs uppercase tracking-wider text-foreground/55 font-semibold">— Jaime Lemus, PROGRESIVA</div>
          </div>
          <a href="#contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-7 py-3.5 font-semibold shadow-card hover:shadow-glow transition">
            Conversar con PROGRESIVA →
          </a>
        </div>
      </div>
    </section>
  );
}
