import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, ChevronLeft, Wine } from "lucide-react";

import {
  getProductoBySlug,
  getRecomendados,
  getSlugsActivos,
} from "@/features/catalogo/queries";
import { AgregarAlCarrito } from "@/features/catalogo/components/AgregarAlCarrito";
import { FichaTecnica } from "@/features/catalogo/components/FichaTecnica";
import { ProductoCard } from "@/features/catalogo/components/ProductoCard";
import { formatCurrency } from "@/lib/format-currency";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getSlugsActivos();
  return slugs.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const producto = await getProductoBySlug(slug);
  if (!producto) return {};
  return {
    title: producto.nombre,
    description: producto.descripcion ?? undefined,
    openGraph: producto.imagen_url
      ? { images: [producto.imagen_url] }
      : undefined,
  };
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = await getProductoBySlug(slug);
  if (!producto) notFound();

  const recomendados = await getRecomendados({
    excluirSlug: producto.slug,
    categoriaId: producto.categoria_id,
    limite: 4,
  });

  const meta = [producto.varietal, producto.anio].filter(Boolean).join(" · ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: producto.nombre,
    description: producto.descripcion ?? undefined,
    brand: { "@type": "Brand", name: "Don Rosendo Wines" },
    offers: {
      "@type": "Offer",
      price: producto.precio,
      priceCurrency: "ARS",
      availability:
        producto.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/productos"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-4" aria-hidden />
        Volver a los vinos
      </Link>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[0.85fr_1fr]">
        {/* Foto: queda fija arriba a la izquierda (sticky en desktop) */}
        <div className="relative mx-auto flex aspect-[3/4] w-full max-w-xs items-center justify-center overflow-hidden rounded-xl bg-secondary/40 lg:sticky lg:top-24">
          {producto.imagen_url ? (
            <Image
              src={producto.imagen_url}
              alt={producto.nombre}
              fill
              priority
              sizes="(min-width: 1024px) 33vw, 80vw"
              className="object-contain p-6"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <Wine className="size-16 text-muted-foreground/40" aria-hidden />
            </div>
          )}
          {producto.premiado && (
            <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-gold backdrop-blur-sm">
              <Award className="size-3" aria-hidden />
              Premiado
            </span>
          )}
        </div>

        <div className="flex flex-col">
          {producto.categorias && (
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {producto.categorias.nombre}
            </span>
          )}
          <h1 className="mt-2 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
            {producto.nombre}
          </h1>
          {meta && (
            <p className="mt-1.5 text-sm text-muted-foreground">{meta}</p>
          )}

          <p className="mt-4 text-2xl font-semibold text-foreground">
            {formatCurrency(producto.precio)}
          </p>

          {producto.descripcion && (
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              {producto.descripcion}
            </p>
          )}

          <div className="mt-6">
            <AgregarAlCarrito stock={producto.stock} />
          </div>

          {/* Línea del producto */}
          {producto.categorias && (
            <div className="mt-5 border-t pt-5 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Línea:</span>{" "}
                <Link
                  href={`/productos?categoria=${producto.categorias.slug}`}
                  className="text-primary hover:underline"
                >
                  {producto.categorias.nombre}
                </Link>
              </p>
            </div>
          )}

          {/* Ficha técnica: unificada en la columna derecha, junto a la info */}
          <FichaTecnica />
        </div>
      </div>

      {/* Recomendados: anima al cliente a seguir eligiendo */}
      {recomendados.length > 0 && (
        <section className="mt-20 border-t pt-12 lg:mt-28">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              También te puede gustar
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Seguí descubriendo
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {recomendados.map((p) => (
              <ProductoCard key={p.id} producto={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
