"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";

type AgregarAlCarritoProps = {
  stock: number;
};

export function AgregarAlCarrito({ stock }: AgregarAlCarritoProps) {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);
  const sinStock = stock <= 0;

  function cambiar(delta: number) {
    setCantidad((c) => Math.min(Math.max(1, c + delta), Math.max(1, stock)));
    setAgregado(false);
  }

  if (sinStock) {
    return (
      <div className="rounded-md border bg-muted px-4 py-3 text-sm font-medium text-muted-foreground">
        Sin stock por el momento
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-md border">
          <button
            type="button"
            onClick={() => cambiar(-1)}
            disabled={cantidad <= 1}
            aria-label="Restar uno"
            className="flex size-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden />
          </button>
          <span className="w-10 text-center text-sm font-medium" aria-live="polite">
            {cantidad}
          </span>
          <button
            type="button"
            onClick={() => cambiar(1)}
            disabled={cantidad >= stock}
            aria-label="Sumar uno"
            className="flex size-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setAgregado(true)}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          <ShoppingBag className="size-4" aria-hidden />
          Agregar al carrito
        </button>
      </div>

      {agregado && (
        <p className="text-sm text-muted-foreground">
          Agregado (demo). El carrito y el checkout llegan en el próximo módulo.
        </p>
      )}
    </div>
  );
}
