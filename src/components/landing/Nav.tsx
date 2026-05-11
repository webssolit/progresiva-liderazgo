import logo from "@/assets/logo-progresiva.webp";

export function Nav() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-white/85 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="PROGRESIVA Consultores SAS" className="h-9 w-auto" />
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.22em] text-foreground/55 font-semibold border-l border-border pl-3">CFO Fraccional</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/80">
          <a href="#problema" className="hover:text-brand-green-deep transition">El problema</a>
          <a href="#que-es" className="hover:text-brand-green-deep transition">Qué es</a>
          <a href="#beneficios" className="hover:text-brand-green-deep transition">Beneficios</a>
          <a href="#modelo" className="hover:text-brand-green-deep transition">Modelo</a>
          <a href="#diagnostico" className="hover:text-brand-green-deep transition">Diagnóstico</a>
          <a href="#contacto" className="hover:text-brand-green-deep transition">Contacto</a>
        </nav>
        <a href="https://progresiva.vercel.app/" target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white px-5 py-2.5 text-sm font-semibold shadow-card hover:shadow-glow transition">
          Agendar diagnóstico
        </a>
      </div>
    </header>
  );
}
