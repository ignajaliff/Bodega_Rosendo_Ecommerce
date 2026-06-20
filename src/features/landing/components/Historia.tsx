import Image from "next/image";

const DATOS = [
  { valor: "Maipú", detalle: "Cruz de Piedra, Mendoza" },
  { valor: "Andes", detalle: "Al pie de la Cordillera" },
  { valor: "Eco", detalle: "USDA · OIA · Kosher" },
] as const;

export function Historia() {
  return (
    <section
      id="historia"
      className="relative isolate scroll-mt-16 overflow-hidden text-white"
      style={{ backgroundColor: "#1a202b" }}
    >
      {/* Imagen de la bodega: solo la mitad superior de la sección */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-20 h-1/2">
        <Image
          src="/bodega-tapa.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
          priority={false}
        />
        {/* Funde la base de la foto hacia el azul oscuro de abajo */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a202b]"
        />
      </div>
      {/* Velo para que el texto se lea sobre la foto */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1a202b]/85 via-[#1a202b]/60 to-[#1a202b]/30"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:py-36">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            La Bodega
          </p>
          <h2 className="mt-3 text-balance font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            Vinos auténticos, al pie de la Cordillera
          </h2>
          <div className="mt-5 space-y-4 text-pretty text-lg leading-relaxed text-white/80">
            <p>
              En Cruz de Piedra, Maipú, rodeados de un entorno natural y libre
              de contaminación, elaboramos vinos que reflejan la esencia de
              nuestra tierra argentina.
            </p>
            <p>
              Tradición, cultura y conocimiento heredados del viejo mundo,
              transformados con el tiempo en una identidad propia. Eso es lo que
              vas a encontrar en cada botella.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {DATOS.map((d) => (
              <div key={d.valor} className="border-l-2 border-gold pl-4">
                <dt className="font-heading text-2xl font-semibold text-white">
                  {d.valor}
                </dt>
                <dd className="mt-1 text-xs text-white/70">{d.detalle}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Video como tarjeta flotante */}
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-2xl">
            <video
              className="absolute inset-0 size-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              controls={false}
              aria-label="Recorrido por la bodega Don Rosendo"
            >
              <source src="/videonosotros.mp4" type="video/mp4" />
              Tu navegador no soporta video HTML5.
            </video>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
