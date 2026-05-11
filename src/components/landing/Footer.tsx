import logoIcon from "@/assets/logo-progresiva-icon.png";

export function Footer() {
  return (
    <footer className="bg-brand-navy-deep text-white/70">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-14 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-white grid place-items-center p-1">
              <img src={logoIcon} alt="PROGRESIVA" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="font-display font-bold text-white tracking-wide">PROGRESIVA</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/50">Consultores SAS</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed">Consultoría estratégica para PYMES: rentabilidad, eficiencia y dirección financiera.</p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand-green font-bold">Servicios</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Diagnóstico empresarial</li>
            <li>CFO Fraccional</li>
            <li>Consultoría financiera</li>
            <li>Transformación digital y adopción de IA</li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-brand-green font-bold">Contacto</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>(+57) 315 674 3829</li>
            <li>www.progresiva.co</li>
            <li>Bogotá, Colombia</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} PROGRESIVA Consultores SAS · Todos los derechos reservados
      </div>
    </footer>
  );
}
