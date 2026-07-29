// Vinos premiados — scroll storytelling: las botellas están apiladas y
// centradas; al hacer scroll y quedar cada vino a la altura de la pantalla, la
// botella se desplaza a la izquierda y su info (imagen + texto) aparece a la
// derecha.

import { VinoScroll } from "./VinoPremiadoCards";

type Vino = {
  nombre: string;
  varietal: string;
  imagen: string;
  paisaje: string;
  descripcion: string;
  distinciones: string[];
};

const VINOS: Vino[] = [
  {
    nombre: "Gran Corte",
    varietal: "Estate · Argentina",
    imagen: "/premiado-rosendo.png",
    paisaje: "/paisaje-bodega-1.jpg",
    descripcion:
      "El corte insignia de la bodega: un blend de autor, complejo y profundo, catado a ciegas por los paladares más exigentes del mundo.",
    distinciones: ["92 pts · A. Larsson", "94 pts · G. & Gaillard", "90 pts · R. Parker"],
  },
  {
    nombre: "Special Selection",
    varietal: "Malbec · Argentina",
    imagen: "/premiado-rosendo.png",
    paisaje: "/paisaje-bodega-2.jpg",
    descripcion:
      "Una selección especial de Malbec: fresca, frutada y con identidad mendocina. Equilibrio y carácter en cada copa.",
    distinciones: ["92 pts · G. & Gaillard", "90 pts · S. Tanzer's"],
  },
  {
    nombre: "Barrel Select",
    varietal: "Malbec · 1100 msnm",
    imagen: "/premiado-rosendo.png",
    paisaje: "/paisaje-bodega-3.jpg",
    descripcion:
      "Malbec de altura criado en barrica. Fruta madura, taninos pulidos y una boca larga y elegante que expresa el terroir de Maipú.",
    distinciones: ["96 pts · Oinus", "94 pts · A. Larsson", "91 pts · J. Suckling"],
  },
];

export function VinosPremiados() {
  return (
    <section
      id="premiados"
      data-no-reveal
      // `overflow-x-clip`: las tarjetas entran desplazadas en X (ver VinoScroll)
      // y, hasta que el observer las activa, sobresalen a la derecha del
      // viewport. Sin recortar acá, eso habilitaba scroll horizontal en móvil.
      // `clip` y no `hidden` para no crear un contenedor de scroll ni recortar
      // en el eje Y (el halo dorado de la botella se desborda a propósito).
      className="scroll-mt-16 overflow-x-clip bg-secondary/40"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-20 sm:px-6 lg:pt-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Vinos Premiados
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Los más distinguidos de la bodega
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Reconocidos por los paladares más exigentes del mundo.
          </p>
        </div>
      </div>

      {/* Cada vino ocupa su propio bloque de scroll */}
      <div>
        {VINOS.map((v, i) => (
          <VinoScroll key={v.nombre} vino={v} indice={i} />
        ))}
      </div>
    </section>
  );
}

export type { Vino };
