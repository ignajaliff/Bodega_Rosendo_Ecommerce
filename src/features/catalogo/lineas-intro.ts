// Intros editoriales por línea para el encabezado de la página de catálogo
// cuando se filtra por una categoría. Texto curado (no viene de la DB).

export type LineaIntro = {
  titulo: string;
  lema: string;
  parrafos: string[];
};

export const LINEAS_INTRO: Record<string, LineaIntro> = {
  "don-rosendo": {
    titulo: "Línea Don Rosendo",
    lema: "La expresión más auténtica del terroir.",
    parrafos: [
      "Inspirada en el gaucho de la viña —honesto, arraigado, con la tierra adentro—, esta línea nace al pie de los Andes, donde el sol y la amplitud térmica de Luján de Cuyo le dan a cada cosecha un carácter inconfundible.",
    ],
  },
  "dona-fina": {
    titulo: "Línea Doña Fina",
    lema: "Elegancia y equilibrio en cada copa.",
    parrafos: [
      "Doña Fina es la cara serena de la bodega: vinos frutados y armoniosos, pensados para disfrutar y compartir.",
      "Nacidos del mismo suelo andino, expresan delicadeza y frescura sin perder la identidad mendocina que distingue a la casa.",
    ],
  },
  jamaaz: {
    titulo: "Línea Jamaaz",
    lema: "Carácter audaz para los que no dejan de experimentar.",
    parrafos: [
      "Jamaaz es el espíritu inquieto de Don Rosendo: un Gran Blend de personalidad, para quienes buscan algo distinto en cada copa.",
      "Un vino de autor que combina varietales con audacia, fiel al terroir pero sin miedo a sorprender.",
    ],
  },
  picabuey: {
    titulo: "Línea Picabuey",
    lema: "Fresca, genuina y con el espíritu de la tierra.",
    parrafos: [
      "Picabuey lleva el nombre de la tierra mendocina y su naturaleza: vinos frescos y genuinos, de trago honesto.",
      "Reserva elaborada al pie de los Andes, que celebra lo auténtico del paisaje y la cosecha.",
    ],
  },
};
