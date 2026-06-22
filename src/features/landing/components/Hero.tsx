import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { HeroImagen } from "./HeroImagen";

export function Hero() {
  return (
    <section
      data-hero
      className="relative isolate flex flex-1 flex-col overflow-hidden bg-ink text-ink-foreground"
    >
      <HeroImagen />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_72%_10%,var(--gold),transparent_60%)] opacity-[0.14]"
      />
      {/* Velo general parejo: oscurece la imagen lo justo para que el texto se
          lea, sin sombra dura de un lado. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-ink/35"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:items-end sm:px-6 sm:text-right lg:py-32">
        <div className="w-full max-w-2xl">
          <p className="flex items-center justify-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#f3d9a4] [text-shadow:0_1px_8px_rgba(20,15,10,0.5)] sm:justify-end sm:text-xs sm:tracking-[0.22em]">
            Cruz de Piedra · Maipú, Mendoza
            <span className="h-px w-8 bg-[#f3d9a4]" />
          </p>

          <h1 className="mt-6 text-balance font-heading text-[2.6rem] font-medium leading-[1.06] tracking-tight text-[#f7efe2] [text-shadow:0_2px_18px_rgba(20,15,10,0.45)] sm:text-6xl sm:leading-[1.04] lg:text-7xl">
            El carácter de los Andes,{" "}
            <span className="italic text-gold">hecho vino.</span>
          </h1>

          <p className="mt-6 mx-auto max-w-xl text-pretty text-sm font-light leading-relaxed text-[#ece3d4]/90 [text-shadow:0_1px_10px_rgba(20,15,10,0.4)] sm:ml-auto sm:mr-0 sm:text-lg">
            Tradición heredada del viejo mundo, identidad mendocina. Vinos
            auténticos elaborados al pie de la Cordillera y llevados directo de
            la bodega a tu mesa.
          </p>

          <div className="mt-24 flex flex-row items-stretch justify-center gap-2.5 sm:mt-9 sm:justify-end sm:gap-3">
            <Link
              href="#vinos"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-gold px-4 text-xs font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5 hover:bg-gold/90 sm:h-12 sm:gap-2 sm:px-7 sm:text-base"
            >
              Descubrí nuestros vinos
              <ArrowRight className="size-3.5 sm:size-4" aria-hidden />
            </Link>
            <Link
              href="#historia"
              className="inline-flex h-9 items-center justify-center rounded-md border border-white/25 px-4 text-xs font-medium text-ink-foreground transition-colors hover:border-gold hover:text-gold sm:h-12 sm:px-7 sm:text-base"
            >
              Conocé la bodega
            </Link>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-[#ece3d4]/80 [text-shadow:0_1px_8px_rgba(20,15,10,0.4)] sm:mt-10 sm:gap-2.5 sm:text-sm sm:justify-end">
            <Star className="size-3.5 fill-gold text-gold sm:size-4" aria-hidden />
            Catados por <span className="text-[#f7efe2]">Andreas Larsson</span>,
            Mejor Sommelier del Mundo
          </p>
        </div>
      </div>
    </section>
  );
}
