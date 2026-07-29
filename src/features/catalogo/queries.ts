// ─────────────────────────────────────────────────────────────────────────────
// MODO DEMO — Supabase deshabilitado.
//
// Estas funciones mantienen exactamente la misma firma que la versión que
// consultaba Supabase (siguen siendo async y devuelven los mismos tipos), así
// que las páginas del catálogo no cambian. Los datos salen de
// `src/data/catalogo-demo.ts` y son ficticios.
//
// Para volver a Supabase: recuperar este archivo desde git (commit ed08546) y
// borrar `src/data/catalogo-demo.ts`.
// ─────────────────────────────────────────────────────────────────────────────

import { CATEGORIAS_DEMO, PRODUCTOS_DEMO } from "@/data/catalogo-demo";
import { type Categoria, type ProductoConLinea } from "./types";

/** Lista las líneas (categorías), ordenadas. */
export async function getCategorias(): Promise<Categoria[]> {
  return [...CATEGORIAS_DEMO].sort((a, b) => a.orden - b.orden);
}

/** Lista productos activos.
 *  En la demo, toda línea muestra los mismos 2 vinos: el filtro por categoría
 *  se ignora a propósito para que cualquier `?categoria=` tenga contenido. */
export async function getProductos(opts?: {
  categoria?: string;
}): Promise<ProductoConLinea[]> {
  void opts;
  return ordenarParaVitrina(PRODUCTOS_DEMO);
}

/** Productos premiados (para destacar en la landing). */
export async function getProductosPremiados(
  limite = 3
): Promise<ProductoConLinea[]> {
  return PRODUCTOS_DEMO.filter((p) => p.activo && p.premiado)
    .sort((a, b) => b.precio - a.precio)
    .slice(0, limite);
}

/** Otros vinos para recomendar, excluyendo el actual.
 *  Con solo 2 vinos en la demo, siempre devuelve el otro. */
export async function getRecomendados(opts: {
  excluirSlug: string;
  categoriaId?: string | null;
  limite?: number;
}): Promise<ProductoConLinea[]> {
  const limite = opts.limite ?? 4;
  return ordenarParaVitrina(
    PRODUCTOS_DEMO.filter((p) => p.activo && p.slug !== opts.excluirSlug)
  ).slice(0, limite);
}

/** Devuelve un producto activo por slug, o null si no existe. */
export async function getProductoBySlug(
  slug: string
): Promise<ProductoConLinea | null> {
  return PRODUCTOS_DEMO.find((p) => p.activo && p.slug === slug) ?? null;
}

/** Slugs de productos activos, para generateStaticParams (ISR). */
export async function getSlugsActivos(): Promise<{ slug: string }[]> {
  return PRODUCTOS_DEMO.filter((p) => p.activo).map((p) => ({ slug: p.slug }));
}

/** Mismo orden que usaba la query de Supabase: premiados primero, luego A-Z. */
function ordenarParaVitrina(items: ProductoConLinea[]): ProductoConLinea[] {
  return [...items].sort(
    (a, b) =>
      Number(b.premiado) - Number(a.premiado) ||
      a.nombre.localeCompare(b.nombre, "es")
  );
}
