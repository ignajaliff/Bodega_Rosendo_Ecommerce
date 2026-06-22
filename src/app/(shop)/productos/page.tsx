import type { Metadata } from "next";

import { getCategorias, getProductos } from "@/features/catalogo/queries";
import { ProductoCard } from "@/features/catalogo/components/ProductoCard";
import { LINEAS_INTRO } from "@/features/catalogo/lineas-intro";

export const metadata: Metadata = {
  title: "Tienda",
  description:
    "Nuestra selección de vinos: Malbec, cortes y reservas elaborados al pie de los Andes, en Maipú, Mendoza.",
};

export default async function ProductosPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const { categoria } = await searchParams;
  const [categorias, productos] = await Promise.all([
    getCategorias(),
    getProductos({ categoria }),
  ]);

  const categoriaActiva = categoria
    ? (categorias.find((c) => c.slug === categoria) ?? null)
    : null;
  const intro = categoria ? LINEAS_INTRO[categoria] : undefined;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-6 sm:px-6 lg:pb-20 lg:pt-8">
      {intro ? (
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Nuestros Vinos
          </p>
          <h1 className="mt-3 text-balance font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            {intro.titulo}
          </h1>
          <p className="mt-4 text-balance font-heading text-xl italic text-foreground/80 sm:text-2xl">
            {intro.lema}
          </p>
          <div className="mx-auto mt-6 max-w-2xl space-y-3 text-pretty text-base leading-relaxed text-muted-foreground">
            {intro.parrafos.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mx-auto mt-8 h-px w-16 bg-gold/60" />
        </header>
      ) : (
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="text-balance font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            {categoriaActiva ? categoriaActiva.nombre : "Tienda"}
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Nuestra selección de vinos
          </p>
        </header>
      )}

      {productos.length === 0 ? (
        <p className="mt-14 text-center text-muted-foreground">
          No hay vinos disponibles por el momento.
        </p>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {productos.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
