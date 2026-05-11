import { MessageCircle } from "lucide-react";

export function Floating() {
  return (
    <>
      <a
        href="https://wa.me/573156743829?text=Hola%2C%20quiero%20más%20información%20sobre%20el%20servicio%20de%20CFO%20Fraccional%20de%20PROGRESIVA"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hablar por WhatsApp"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[oklch(0.72_0.17_145)] text-white pl-4 pr-5 py-3.5 font-semibold shadow-glow hover:scale-105 transition"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline text-sm">Hablar con un asesor</span>
      </a>
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 p-3 bg-white/95 backdrop-blur border-t border-border/60">
        <a href="https://progresiva.vercel.app/" target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center rounded-full bg-gradient-brand text-white py-3 font-semibold shadow-card">
          Agendar diagnóstico
        </a>
      </div>
    </>
  );
}
