import { getProductosPremiados } from "@/features/catalogo/queries";
import { ProductoCard } from "@/features/catalogo/components/ProductoCard";

export async function VinosPremiados() {
  const premiados = await getProductosPremiados(3);
  if (premiados.length === 0) return null;

  return (
    <section id="premiados" className="scroll-mt-16 border-y bg-secondary/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Vinos Premiados
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Los más distinguidos de la bodega
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Etiquetas reconocidas por su carácter y calidad. Entrá a cada una
            para conocerla y sumarla a tu pedido.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {premiados.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
      </div>
    </section>
  );
}
