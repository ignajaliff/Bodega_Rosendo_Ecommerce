// ─────────────────────────────────────────────────────────────────────────────
// DATOS DEMO — contenido FICTICIO, hardcodeado.
//
// Mientras Supabase está deshabilitado, el catálogo se alimenta de este archivo.
// Los vinos, precios, puntajes y notas de cata son INVENTADOS: sirven para la
// demostración, no son datos reales de la bodega.
//
// Para volver a Supabase: restaurar `src/features/catalogo/queries.ts` a su
// versión con `createPublicClient()` y borrar este archivo. Los tipos son los
// mismos (`Categoria` / `ProductoConLinea`), así que las páginas no cambian.
// ─────────────────────────────────────────────────────────────────────────────

import { type Categoria, type ProductoConLinea } from "@/features/catalogo/types";

const AHORA = "2026-01-01T00:00:00.000Z";

/** Las 4 líneas de la bodega. Se mantienen para que el filtro por
 *  `?categoria=` siga resolviendo el encabezado editorial de cada línea. */
export const CATEGORIAS_DEMO: Categoria[] = [
  {
    id: "cat-don-rosendo",
    slug: "don-rosendo",
    nombre: "Don Rosendo",
    descripcion: "La línea insignia de la bodega.",
    orden: 1,
    created_at: AHORA,
    updated_at: AHORA,
  },
  {
    id: "cat-dona-fina",
    slug: "dona-fina",
    nombre: "Doña Fina",
    descripcion: "Elegancia y equilibrio en cada copa.",
    orden: 2,
    created_at: AHORA,
    updated_at: AHORA,
  },
  {
    id: "cat-jamaaz",
    slug: "jamaaz",
    nombre: "Jamaaz",
    descripcion: "Carácter audaz, para los que experimentan.",
    orden: 3,
    created_at: AHORA,
    updated_at: AHORA,
  },
  {
    id: "cat-picabuey",
    slug: "picabuey",
    nombre: "Picabuey",
    descripcion: "Fresca, genuina y con el espíritu de la tierra.",
    orden: 4,
    created_at: AHORA,
    updated_at: AHORA,
  },
];

const LINEA_INSIGNIA = {
  nombre: "Don Rosendo",
  slug: "don-rosendo",
};

/** Los 2 vinos ficticios de la demo. Se muestran en TODAS las líneas. */
export const PRODUCTOS_DEMO: ProductoConLinea[] = [
  {
    id: "prod-cumbre-nevada",
    slug: "cumbre-nevada-gran-reserva",
    nombre: "Cumbre Nevada",
    descripcion:
      "Gran Reserva de guarda, nacido de viñedos a 1.100 msnm donde la nieve de la Cordillera marca el ritmo de la cosecha. Dieciocho meses en barricas de roble francés le dan una nariz de ciruela madura, violetas y un fondo de chocolate amargo. En boca es amplio y sedoso, de taninos pulidos y un final largo y mineral que recuerda a la piedra del río.",
    precio: 28500,
    stock: 24,
    activo: true,
    premiado: true,
    varietal: "Malbec",
    anio: 2019,
    imagen_url: "/barrel_select_malbec.png",
    categoria_id: "cat-don-rosendo",
    created_at: AHORA,
    updated_at: AHORA,
    categorias: LINEA_INSIGNIA,
  },
  {
    id: "prod-viento-zonda",
    slug: "viento-zonda-corte-de-autor",
    nombre: "Viento Zonda",
    descripcion:
      "Corte de autor que toma su nombre del viento cálido que baja de los Andes y despierta la viña. Malbec y Cabernet Franc en partes casi iguales, con un toque de Petit Verdot que le aporta color y estructura. Frutos rojos frescos, pimienta negra y hierbas de monte; de trago jugoso y directo, pensado para la mesa compartida.",
    precio: 19900,
    stock: 42,
    activo: true,
    premiado: false,
    varietal: "Malbec · Cabernet Franc",
    anio: 2021,
    imagen_url: "/gran_corte.png",
    categoria_id: "cat-don-rosendo",
    created_at: AHORA,
    updated_at: AHORA,
    categorias: LINEA_INSIGNIA,
  },
];
