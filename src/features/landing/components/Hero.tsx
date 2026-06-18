import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      {/*
        Slot para la imagen real del hero (la pintura del jinete criollo):
        descomentar y colocar el archivo en /public/hero.jpg
        <Image src="/hero.jpg" alt="" fill priority sizes="100vw"
          className="absolute inset-0 -z-10 object-cover opacity-60" />
      */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_72%_10%,var(--gold),transparent_60%)] opacity-[0.14]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_65%_at_6%_98%,var(--primary),transparent_55%)] opacity-50"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 lg:min-h-[88vh] lg:py-32">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Cruz de Piedra · Maipú, Mendoza
          </p>

          <h1 className="mt-6 text-balance font-heading text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            El carácter de los Andes, hecho vino.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-foreground/75">
            Tradición heredada del viejo mundo, identidad mendocina. Vinos
            auténticos elaborados al pie de la Cordillera y llevados directo de
            la bodega a tu mesa.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#vinos"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-7 text-base font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5 hover:bg-gold/90"
            >
              Descubrí nuestros vinos
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="#historia"
              className="inline-flex h-12 items-center justify-center rounded-md border border-white/25 px-7 text-base font-medium text-ink-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Conocé la bodega
            </Link>
          </div>

          <p className="mt-10 flex items-center gap-2.5 text-sm text-ink-foreground/65">
            <Star className="size-4 fill-gold text-gold" aria-hidden />
            Catados por <span className="text-ink-foreground">Andreas Larsson</span>,
            Mejor Sommelier del Mundo
          </p>
        </div>
      </div>
    </section>
  );
}
