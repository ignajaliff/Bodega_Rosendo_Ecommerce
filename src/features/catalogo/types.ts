import { type Tables } from "@/integrations/supabase/types";

export type Categoria = Tables<"categorias">;
export type Producto = Tables<"productos">;

/** Producto con su línea (categoría) embebida. */
export type ProductoConLinea = Producto & {
  categorias: Pick<Categoria, "nombre" | "slug"> | null;
};
