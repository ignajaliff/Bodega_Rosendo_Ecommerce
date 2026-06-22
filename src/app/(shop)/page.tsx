import { Hero } from "@/features/landing/components/Hero";
import { TrustBar } from "@/features/landing/components/TrustBar";
import { WineLines } from "@/features/landing/components/WineLines";
import { Historia } from "@/features/landing/components/Historia";
import { Distinciones } from "@/features/landing/components/Distinciones";
import { MapaBodegas } from "@/features/landing/components/MapaBodegas";
import { VinosPremiados } from "@/features/landing/components/VinosPremiados";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      {/* Hero + insights ocupan juntos una pantalla completa. */}
      <div className="flex min-h-[100svh] flex-col">
        <Hero />
        <TrustBar />
      </div>
      {/* Las secciones y su contenido aparecen al scrollear vía las reglas
          scroll-driven de globals.css (clase .landing-reveal). */}
      <div className="landing-reveal">
        <WineLines />
        <VinosPremiados />
        <Historia />
        <Distinciones />
        <MapaBodegas />
      </div>
    </>
  );
}
