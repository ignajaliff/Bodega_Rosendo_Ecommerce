import { Hero } from "@/features/landing/components/Hero";
import { TrustBar } from "@/features/landing/components/TrustBar";
import { WineLines } from "@/features/landing/components/WineLines";
import { Historia } from "@/features/landing/components/Historia";
import { Distinciones } from "@/features/landing/components/Distinciones";
import { VinosPremiados } from "@/features/landing/components/VinosPremiados";
import { CtaFinal } from "@/features/landing/components/CtaFinal";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <WineLines />
      <VinosPremiados />
      <Historia />
      <Distinciones />
      <CtaFinal />
    </>
  );
}
