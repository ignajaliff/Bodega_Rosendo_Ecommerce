// Sección de presencia global. El mapa interactivo (puntos + pines por país)
// es un documento HTML autocontenido en /public/mapa-global.html, embebido vía
// iframe para conservar su CSS/JS tal cual.

const MAPA_BG = "#172636"; // mismo navy del propio mapa

export function MapaBodegas() {
  return (
    <section
      id="presencia"
      className="scroll-mt-16"
      style={{ backgroundColor: MAPA_BG }}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <iframe
          src="/mapa-global.html?v=3"
          title="Presencia global de Don Rosendo en el mundo"
          loading="lazy"
          scrolling="no"
          className="mx-auto block w-full max-w-5xl border-0"
          style={{ height: "620px" }}
        />
      </div>
    </section>
  );
}
