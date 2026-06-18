import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, ChevronLeft, Wine } from "lucide-react";

import {
  getProductoBySlug,
  getSlugsActivos,
} from "@/features/catalogo/queries";
import { AgregarAlCarrito } from "@/features/catalogo/components/AgregarAlCarrito";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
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

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-secondary">
          {producto.imagen_url ? (
            <Image
              src={producto.imagen_url}
              alt={producto.nombre}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <Wine className="size-20 text-muted-foreground/40" aria-hidden />
            </div>
          )}
          {producto.premiado && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-gold backdrop-blur-sm">
              <Award className="size-3.5" aria-hidden />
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
          <h1 className="mt-2 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            {producto.nombre}
          </h1>
          {meta && (
            <p className="mt-2 text-base text-muted-foreground">{meta}</p>
          )}

          <p className="mt-6 text-3xl font-semibold text-foreground">
            {formatCurrency(producto.precio)}
          </p>

          {producto.descripcion && (
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              {producto.descripcion}
            </p>
          )}

          <div className="mt-8">
            <AgregarAlCarrito stock={producto.stock} />
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            {producto.stock > 0
              ? `${producto.stock} unidades disponibles · Envíos a todo el país`
              : "Sin stock por el momento"}
          </p>
        </div>
      </div>
    </div>
  );
}
