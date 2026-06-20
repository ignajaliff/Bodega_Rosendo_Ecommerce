import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CosechaBurst, type ElementoCosecha } from "./CosechaBurst";

type Linea = {
  nombre: string;
  slug: string;
  etiqueta: string;
  descripcion: string;
  // Foto de la botella. Vacío = sin imagen (se muestra un placeholder).
  imagen?: string;
  // Funde el fondo blanco de la foto con el fondo de la sección (mix-blend).
  quitarFondo?: boolean;
  // Ajuste fino de tamaño para emparejar botellas con distinto encuadre
  // (clase Tailwind de escala/altura aplicada a la imagen).
  ajuste?: string;
  // Elemento representativo que "explota" detrás de la botella al hover.
  elemento: ElementoCosecha;
};

// Copy provisional por línea — refinar con la descripción real de cada gama.
const LINEAS: Linea[] = [
  {
    nombre: "Don Rosendo",
    slug: "don-rosendo",
    etiqueta: "Línea insignia",
    descripcion:
      "Malbec Barrel Select de guarda y cortes de autor que expresan el terroir de Maipú.",
    imagen: "/botella-don-rosendo.png",
    // PNG muy alto/fino (284×1024): la botella ya llena el alto.
    ajuste: "scale-100",
    elemento: "tierra",
  },
  {
    nombre: "Doña Fina",
    slug: "dona-fina",
    etiqueta: "Elegante",
    descripcion:
      "Malbec Reserva frutado y equilibrado, pensado para disfrutar y compartir.",
    imagen: "/botella-dona-fina.png",
    quitarFondo: true,
    ajuste: "scale-[1.06]",
    elemento: "petalos",
  },
  {
    nombre: "Jamaaz",
    slug: "jamaaz",
    etiqueta: "Audaz",
    descripcion:
      "Un Gran Blend de carácter para quienes nunca dejan de experimentar.",
    imagen: "/botella-jamaaz.png",
    quitarFondo: true,
    ajuste: "scale-[1.04]",
    elemento: "chispas",
  },
  {
    nombre: "Picabuey",
    slug: "picabuey",
    etiqueta: "Auténtica",
    descripcion:
      "Malbec Reserve fresco y genuino, con el espíritu de la tierra mendocina.",
    imagen: "/botella-picabuey.webp",
    ajuste: "scale-[1.02]",
    elemento: "plumas",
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

        <div className="group/grid mt-16 grid items-end gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {LINEAS.map((linea) => (
            <Link
              key={linea.nombre}
              href={`/productos?categoria=${linea.slug}`}
              className="group relative flex flex-col text-center transition-all duration-500 ease-out hover:z-20 group-hover/grid:opacity-45 hover:!opacity-100 hover:scale-[1.18]"
            >
              <div className="relative h-80 w-full">
                {/* Spotlight / halo tenue que se enciende detrás al hover */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 top-1/4 -z-10 rounded-full bg-[radial-gradient(60%_55%_at_50%_60%,var(--gold)_0%,transparent_70%)] opacity-0 blur-2xl transition-opacity duration-500 ease-out group-hover:opacity-25"
                />
                {/* Explosión del elemento representativo de la línea */}
                <CosechaBurst tipo={linea.elemento} />
                {linea.imagen ? (
                  <Image
                    src={linea.imagen}
                    alt={`Botella de la línea ${linea.nombre}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={`origin-bottom object-contain object-bottom transition-all duration-500 ease-out group-hover:-translate-y-2 ${
                      linea.ajuste ?? ""
                    } ${
                      linea.quitarFondo
                        ? "mix-blend-multiply"
                        : "drop-shadow-md group-hover:drop-shadow-[0_20px_28px_rgba(0,0,0,0.28)]"
                    }`}
                  />
                ) : (
                  // Placeholder cuando aún no hay foto de la botella.
                  <div className="absolute inset-x-0 bottom-0 top-1/4 flex items-center justify-center rounded-2xl border border-dashed border-border bg-secondary/60 transition-all duration-500 ease-out group-hover:-translate-y-2">
                    <span className="font-heading text-5xl font-semibold text-muted-foreground/60">
                      {linea.nombre.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col items-center">
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-primary">
                  {linea.etiqueta}
                </p>
                <h3 className="mt-1.5 font-heading text-2xl font-semibold leading-tight">
                  {linea.nombre}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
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
