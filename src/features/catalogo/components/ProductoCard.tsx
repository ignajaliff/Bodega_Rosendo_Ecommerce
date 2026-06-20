import Link from "next/link";
import Image from "next/image";
import { Award, Wine } from "lucide-react";

import { formatCurrency } from "@/lib/format-currency";
import { type ProductoConLinea } from "../types";

type ProductoCardProps = {
  producto: ProductoConLinea;
};

export function ProductoCard({ producto }: ProductoCardProps) {
  const meta = [producto.varietal, producto.anio].filter(Boolean).join(" · ");
  const sinStock = producto.stock <= 0;

  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {producto.imagen_url ? (
          <Image
            src={producto.imagen_url}
            alt={producto.nombre}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <Wine className="size-12 text-muted-foreground/40" aria-hidden />
          </div>
        )}

        {producto.premiado && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-gold backdrop-blur-sm">
            <Award className="size-3" aria-hidden />
            Premiado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        {producto.categorias && (
          <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            {producto.categorias.nombre}
          </span>
        )}
        <h3 className="mt-1 font-heading text-xl font-semibold leading-tight">
          {producto.nombre}
        </h3>
        {meta && <p className="mt-1 text-sm text-muted-foreground">{meta}</p>}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">
            {formatCurrency(producto.precio)}
          </span>
          {sinStock ? (
            <span className="text-xs font-medium text-muted-foreground">
              Sin stock
            </span>
          ) : (
            <span className="text-sm font-medium text-primary">Ver →</span>
          )}
        </div>
      </div>
    </Link>
  );
}
