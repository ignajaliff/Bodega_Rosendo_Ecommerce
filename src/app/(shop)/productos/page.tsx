import type { Metadata } from "next";

import { getCategorias, getProductos } from "@/features/catalogo/queries";
import { ProductoCard } from "@/features/catalogo/components/ProductoCard";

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
  const titulo = categoriaActiva ? categoriaActiva.nombre : "Tienda";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
      <header className="mx-auto max-w-2xl text-center">
        <h1 className="text-balance font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
          {titulo}
        </h1>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          Nuestra selección de vinos
        </p>
      </header>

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
