"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Vino } from "./VinosPremiados";

// Bloque de "scroll storytelling" para un vino premiado: arranca con la botella
// centrada; cuando el bloque queda a la altura de la pantalla, la botella se
// desplaza a la izquierda y la info (paisaje + texto + distinciones) entra
// desde la derecha.

export function VinoScroll({ vino, indice }: { vino: Vino; indice: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setActivo(entry.isIntersecting),
      {
        // Se activa cuando el bloque está en la franja central de la pantalla.
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0,
      }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mx-auto flex min-h-[88vh] w-full max-w-6xl items-center px-4 sm:px-6"
    >
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-2">
        {/* Botella: centrada al inicio, se corre a la izquierda al activarse */}
        <div
          className={`relative mx-auto h-[60vh] w-full max-w-sm transition-transform duration-[1100ms] ease-out lg:mx-0 ${
            activo ? "lg:translate-x-0" : "lg:translate-x-[55%]"
          }`}
          style={{ zIndex: 2 }}
        >
          <div
            aria-hidden
            className={`absolute inset-x-0 bottom-0 top-1/4 -z-10 rounded-full bg-[radial-gradient(60%_55%_at_50%_60%,var(--gold)_0%,transparent_70%)] blur-2xl transition-opacity duration-[1100ms] ${
              activo ? "opacity-25" : "opacity-0"
            }`}
          />
          <Image
            src={vino.imagen}
            alt={`Botella ${vino.nombre}`}
            fill
            sizes="(min-width: 1024px) 30vw, 80vw"
            className="object-contain drop-shadow-xl"
            priority={indice === 0}
          />
        </div>

        {/* Info: entra desde la derecha al activarse (con leve retraso) */}
        <div
          className={`flex flex-col items-start transition-all duration-[1100ms] delay-200 ease-out ${
            activo
              ? "translate-x-0 opacity-100"
              : "translate-x-16 opacity-0"
          }`}
        >
          {/* Paisaje */}
          <div className="relative mb-6 h-60 w-full overflow-hidden rounded-lg sm:h-72">
            <Image
              src={vino.paisaje}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent"
            />
          </div>

          <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-primary">
            {vino.varietal}
          </p>
          <h3 className="mt-1.5 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
            {vino.nombre}
          </h3>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            {vino.descripcion}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {vino.distinciones.map((d) => (
              <li
                key={d}
                className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold text-foreground"
              >
                {d}
              </li>
            ))}
          </ul>

          {/* Botón al vino (provisional: lleva al catálogo hasta tener la página
              individual de cada etiqueta). */}
          <Link
            href="/productos"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-7 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Ver vino
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
