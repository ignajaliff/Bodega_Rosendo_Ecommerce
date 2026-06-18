import { Award, Sparkles, Star } from "lucide-react";

const DISTINCIONES = [
  {
    icon: Star,
    titulo: "Catados por el Mejor Sommelier del Mundo",
    detalle:
      "Nuestros Select Malbec 2013 y Select 2015 fueron degustados por Andreas Larsson, elegido Mejor Sommelier del Mundo.",
  },
  {
    icon: Award,
    titulo: "Vinos medallados",
    detalle:
      "Etiquetas premiadas en concursos vitivinícolas dentro y fuera de la Argentina.",
  },
  {
    icon: Sparkles,
    titulo: "Calidad certificada",
    detalle:
      "Producción eco-friendly con certificaciones USDA, OIA y Kosher que respaldan cada cosecha.",
  },
] as const;

const CERTIFICACIONES = ["USDA", "OIA", "Kosher", "Eco-friendly"] as const;

const VIDEOS = [
  { id: "45Q9UIJKE0U", titulo: "Don Rosendo Wines — video 1" },
  { id: "Z-9Q8S2qmzQ", titulo: "Don Rosendo Wines — video 2" },
] as const;

export function Distinciones() {
  return (
    <section
      id="distinciones"
      className="scroll-mt-16 bg-ink text-ink-foreground"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            Distinciones
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Reconocidos dentro y fuera del país
          </h2>
          <p className="mt-4 text-pretty text-lg text-ink-foreground/70">
            No lo decimos solo nosotros: nuestros vinos hablan por sí mismos.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {VIDEOS.map((video, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/10 bg-black"
            >
              <div className="relative aspect-video">
                <iframe
                  className="absolute inset-0 size-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  title={video.titulo}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {DISTINCIONES.map(({ icon: Icon, titulo, detalle }) => (
            <div
              key={titulo}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-7"
            >
              <Icon className="size-7 text-gold" aria-hidden />
              <h3 className="mt-5 font-heading text-2xl font-semibold leading-tight">
                {titulo}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-foreground/70">
                {detalle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {CERTIFICACIONES.map((cert) => (
            <span
              key={cert}
              className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-ink-foreground/80"
            >
              {cert}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
