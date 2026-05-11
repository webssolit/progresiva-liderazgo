import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Problem } from "@/components/landing/Problem";
import { WhatIsCFO } from "@/components/landing/WhatIsCFO";
import { Differentiator } from "@/components/landing/Differentiator";
import { Benefits } from "@/components/landing/Benefits";
import { Diagnosis } from "@/components/landing/Diagnosis";
import { LiquidityCalculator } from "@/components/landing/LiquidityCalculator";
import { EngagementModel } from "@/components/landing/EngagementModel";
import { Trust } from "@/components/landing/Trust";
import { About } from "@/components/landing/About";
import { OtherFractional } from "@/components/landing/OtherFractional";
import { LeadForm } from "@/components/landing/LeadForm";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { Floating } from "@/components/landing/Floating";

export const Route = createFileRoute("/cfo")({
  head: () => ({
    meta: [
      { title: "CFO Fraccional en Colombia | Dirección Financiera Estratégica para PYMES | PROGRESIVA" },
      { name: "description", content: "CFO Fraccional para empresas en crecimiento: dirección financiera estratégica, flujo de caja, rentabilidad y KPIs ejecutivos sin el costo de una vicepresidencia financiera." },
      { name: "keywords", content: "CFO Fraccional Colombia, dirección financiera estratégica, CFO para PYMES, consultoría financiera empresarial, flujo de caja empresarial, rentabilidad empresarial, director financiero externo" },
      { property: "og:title", content: "CFO Fraccional · Dirección financiera estratégica para PYMES | PROGRESIVA" },
      { property: "og:description", content: "No necesita un director financiero a tiempo completo. Pero sí necesita dirección financiera. Conozca el servicio de CFO Fraccional de PROGRESIVA." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <LiquidityCalculator />

        <WhatIsCFO />
        <Differentiator />
        <Benefits />
        <Diagnosis />
        <EngagementModel />
        <Trust />
        <About />
        <OtherFractional />
        <LeadForm />
        <FinalCTA />
      </main>
      <Footer />
      <Floating />
      <Toaster />
    </div>
  );
}
