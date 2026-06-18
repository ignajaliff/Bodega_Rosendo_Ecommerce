import { createPublicClient } from "@/integrations/supabase/public";
import { type Categoria, type ProductoConLinea } from "./types";

const SELECT_PRODUCTO = "*, categorias(nombre, slug)";

/** Lista las líneas (categorías), ordenadas. */
export async function getCategorias(): Promise<Categoria[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categorias")
    .select("*")
    .order("orden", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

/** Lista productos activos. Filtra por slug de línea si se pasa. */
export async function getProductos(opts?: {
  categoria?: string;
}): Promise<ProductoConLinea[]> {
  const supabase = createPublicClient();

  let query = supabase
    .from("productos")
    .select(SELECT_PRODUCTO)
    .eq("activo", true);

  if (opts?.categoria) {
    const { data: cat } = await supabase
      .from("categorias")
      .select("id")
      .eq("slug", opts.categoria)
      .maybeSingle();
    if (!cat) return [];
    query = query.eq("categoria_id", cat.id);
  }

  const { data, error } = await query
    .order("premiado", { ascending: false })
    .order("nombre", { ascending: true })
    .returns<ProductoConLinea[]>();
  if (error) throw error;
  return data ?? [];
}

/** Productos premiados (para destacar en la landing). */
export async function getProductosPremiados(
  limite = 3
): Promise<ProductoConLinea[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("productos")
    .select(SELECT_PRODUCTO)
    .eq("activo", true)
    .eq("premiado", true)
    .order("precio", { ascending: false })
    .limit(limite)
    .returns<ProductoConLinea[]>();
  if (error) throw error;
  return data ?? [];
}

/** Devuelve un producto activo por slug, o null si no existe. */
export async function getProductoBySlug(
  slug: string
): Promise<ProductoConLinea | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("productos")
    .select(SELECT_PRODUCTO)
    .eq("slug", slug)
    .eq("activo", true)
    .maybeSingle()
    .returns<ProductoConLinea | null>();
  if (error) throw error;
  return data;
}

/** Slugs de productos activos, para generateStaticParams (ISR). */
export async function getSlugsActivos(): Promise<{ slug: string }[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("productos")
    .select("slug")
    .eq("activo", true);
  if (error) throw error;
  return data ?? [];
}
