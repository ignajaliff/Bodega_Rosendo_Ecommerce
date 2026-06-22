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
      className="group flex flex-col items-center text-center"
    >
      <div className="relative h-72 w-full">
        {producto.imagen_url ? (
          <Image
            src={producto.imagen_url}
            alt={producto.nombre}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <Wine className="size-12 text-muted-foreground/40" aria-hidden />
          </div>
        )}

        {producto.premiado && (
          <span className="absolute left-1/2 top-2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-widest text-gold backdrop-blur-sm">
            <Award className="size-3" aria-hidden />
            Premiado
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-col items-center">
        <h3 className="font-heading text-base font-semibold leading-tight text-primary transition-colors group-hover:text-primary/80">
          {producto.nombre}
        </h3>
        {meta && (
          <p className="mt-0.5 text-xs uppercase tracking-wider text-muted-foreground">
            {meta}
          </p>
        )}
        <span className="mt-2 text-sm font-semibold text-foreground">
          {sinStock ? (
            <span className="text-muted-foreground">Sin stock</span>
          ) : (
            formatCurrency(producto.precio)
          )}
        </span>
      </div>
    </Link>
  );
}
