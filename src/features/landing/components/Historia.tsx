const DATOS = [
  { valor: "Maipú", detalle: "Cruz de Piedra, Mendoza" },
  { valor: "Andes", detalle: "Al pie de la Cordillera" },
  { valor: "Eco", detalle: "USDA · OIA · Kosher" },
] as const;

export function Historia() {
  return (
    <section id="historia" className="scroll-mt-16 bg-background">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            La Bodega
          </p>
          <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Vinos auténticos, al pie de la Cordillera
          </h2>
          <div className="mt-5 space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground">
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
                <dt className="font-heading text-2xl font-semibold text-foreground">
                  {d.valor}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">
                  {d.detalle}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border bg-ink shadow-lg">
            <video
              className="absolute inset-0 size-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Recorrido por la bodega Don Rosendo"
            >
              <source src="/videonosotros.mp4" type="video/mp4" />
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
