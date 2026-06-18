import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function CtaFinal() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-7 px-4 py-20 text-center sm:px-6 lg:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
          Directo de la bodega
        </p>
        <h2 className="max-w-2xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Llevá Don Rosendo a tu mesa
        </h2>
        <p className="max-w-xl text-pretty text-lg text-primary-foreground/80">
          Elegí tus etiquetas y recibilas donde estés. Vinos auténticos del pie
          de los Andes, a un clic.
        </p>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/productos"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-7 text-base font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5 hover:bg-gold/90"
          >
            Ver todos los vinos
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a
            href="mailto:ventas@donrosendowines.com"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/30 px-7 text-base font-medium text-primary-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <Mail className="size-4" aria-hidden />
            Escribinos
          </a>
        </div>
      </div>
    </section>
  );
}
