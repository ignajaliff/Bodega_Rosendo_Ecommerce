import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

type Linea = {
  nombre: string;
  slug: string;
  etiqueta: string;
  descripcion: string;
  imagen: string;
};

// Copy provisional por línea — refinar con la descripción real de cada gama.
const LINEAS: Linea[] = [
  {
    nombre: "Don Rosendo",
    slug: "don-rosendo",
    etiqueta: "Línea insignia",
    descripcion:
      "Malbec Barrel Select de guarda y cortes de autor que expresan el terroir de Maipú.",
    imagen: "/linea-don-rosendo.png",
  },
  {
    nombre: "Doña Fina",
    slug: "dona-fina",
    etiqueta: "Elegante",
    descripcion:
      "Malbec Reserva frutado y equilibrado, pensado para disfrutar y compartir.",
    imagen: "/linea-dona-fina.png",
  },
  {
    nombre: "Jamaaz",
    slug: "jamaaz",
    etiqueta: "Audaz",
    descripcion:
      "Un Gran Blend de carácter para quienes nunca dejan de experimentar.",
    imagen: "/linea-jamaaz.png",
  },
  {
    nombre: "Picabuey",
    slug: "picabuey",
    etiqueta: "Auténtica",
    descripcion:
      "Malbec Reserve fresco y genuino, con el espíritu de la tierra mendocina.",
    imagen: "/linea-picabuey.png",
  },
];

export function WineLines() {
  return (
    <section id="vinos" className="scroll-mt-16 bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Nuestros Vinos
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Cuatro líneas, una misma tierra
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Cada gama nace del mismo suelo al pie de los Andes, con su propio
            carácter. Elegí la tuya y recibila directo de la bodega.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LINEAS.map((linea) => (
            <Link
              key={linea.nombre}
              href={`/productos?categoria=${linea.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                <Image
                  src={linea.imagen}
                  alt={`Etiqueta de la línea ${linea.nombre}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-gold backdrop-blur-sm">
                  {linea.etiqueta}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-2xl font-semibold leading-tight">
                  {linea.nombre}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {linea.descripcion}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                  Ver línea
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/productos"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Ver todos los vinos
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
