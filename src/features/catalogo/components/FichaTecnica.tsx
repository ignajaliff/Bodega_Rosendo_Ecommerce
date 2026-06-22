import { Box, Package, Wine } from "lucide-react";

// Ficha técnica del vino. Por ahora con datos fijos (tomados de la ficha real de
// Don Rosendo Select); más adelante puede hacerse dinámica por producto.

const VINEDO = [
  { label: "Ubicación del viñedo", valor: "Luján de Cuyo" },
  { label: "Altitud", valor: "950 msnm" },
  { label: "Edad del viñedo", valor: "22 años" },
  { label: "Suelo", valor: "Aluvional" },
  { label: "Sistema de conducción", valor: "Espaldero" },
  { label: "Sistema de riego", valor: "Por goteo" },
  { label: "Modo de cosecha", valor: "Manual" },
  { label: "Rendimiento", valor: "6000 kg x hectárea" },
  { label: "Añejamiento", valor: "12 meses en barricas de roble francés" },
];

const PROCESO = [
  {
    titulo: "Época y tipo de cosecha",
    texto:
      "Se cosechan conjuntamente las dos variedades a mano, la última semana de abril y la primera de mayo, y se transporta en bines de 300 kg.",
  },
  {
    titulo: "Cofermentación",
    texto:
      "3 días de maceración en frío, 8 días de fermentación a 26-28 °C y 20 días de maceración postfermentativa.",
  },
  {
    titulo: "Añejamiento",
    texto:
      "12 meses en barricas de roble francés (50% de segundo uso y 50% nuevas), luego pasa un mínimo de 8 meses en botella.",
  },
];

const PACKAGING = [
  {
    icon: Wine,
    titulo: "Botella llena",
    detalle: "Peso: 1,3 kg · Cónica baja pesada",
  },
  {
    icon: Box,
    titulo: "6×750",
    detalle: "Peso x caja: 14,6 kg · Alto 30,8 · Ancho 17 · Largo 25,5 cm",
  },
  {
    icon: Package,
    titulo: "Cajas x pallet",
    detalle: "70 unidades (1 × 1,2 m) · Peso total: 572 kg",
  },
];

export function FichaTecnica() {
  return (
    <section className="mt-6 border-t pt-5">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-primary">
        Ficha técnica
      </p>

      {/* Datos del viñedo en dos columnas, compactos */}
      <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
        {VINEDO.map(({ label, valor }) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-2 border-b border-border/50 pb-1.5 text-xs"
          >
            <dt className="font-semibold text-foreground">{label}</dt>
            <dd className="text-right text-muted-foreground">{valor}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs font-medium text-foreground">
        Malbec · Carménère
      </p>

      {/* Proceso, condensado */}
      <div className="mt-4 space-y-2">
        {PROCESO.map(({ titulo, texto }) => (
          <p key={titulo} className="text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">{titulo}:</span>{" "}
            {texto}
          </p>
        ))}
      </div>

      {/* Packaging / logística, en fila chica */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {PACKAGING.map(({ icon: Icon, titulo, detalle }) => (
          <div
            key={titulo}
            className="flex flex-col items-center rounded-md border border-border/50 bg-secondary/30 p-2.5 text-center"
          >
            <Icon className="size-5 text-primary" aria-hidden />
            <p className="mt-1.5 text-[0.7rem] font-semibold text-foreground">
              {titulo}
            </p>
            <p className="mt-0.5 text-[0.65rem] leading-snug text-muted-foreground">
              {detalle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
