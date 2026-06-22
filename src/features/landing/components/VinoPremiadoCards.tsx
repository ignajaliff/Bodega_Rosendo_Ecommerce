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
      ([entry]) => {
        // Solo activamos (no desactivamos): una vez que entró, queda visible,
        // así la animación de aparición no se revierte al seguir scrolleando.
        if (entry.isIntersecting) setActivo(true);
      },
      {
        // Se activa cuando el bloque asoma ~20% en la pantalla.
        rootMargin: "0px 0px -20% 0px",
        threshold: 0.15,
      }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="mx-auto flex min-h-[80vh] w-full max-w-6xl items-center px-4 py-12 sm:px-6 sm:py-0 lg:min-h-[88vh]"
    >
      {/* Grid asimétrico: botella (columna estrecha) a la izquierda, info a la
          derecha. Se mantiene en 2 columnas también en móvil (tipo notebook),
          con la botella más angosta para no aplastar la info. */}
      <div className="grid w-full grid-cols-[0.85fr_1.15fr] items-center gap-4 sm:gap-8 lg:grid-cols-2">
        {/* Botella: entra desde la izquierda al activarse (en móvil y desktop).
            En desktop además parte centrada (translate 55%) y se corre. */}
        <div
          className={`relative h-[44vh] w-full transition-all duration-[1100ms] ease-out sm:h-[60vh] sm:max-w-sm lg:mx-0 ${
            activo
              ? "translate-x-0 opacity-100 lg:translate-x-0"
              : "-translate-x-12 opacity-0 lg:translate-x-[55%] lg:opacity-100"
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
            sizes="(min-width: 1024px) 30vw, 40vw"
            className="object-contain object-left drop-shadow-xl sm:object-center"
            priority={indice === 0}
          />
        </div>

        {/* Info: entra desde la derecha al activarse (en móvil y desktop), con
            leve retraso para que la botella entre primero. */}
        <div
          className={`flex flex-col items-start transition-all duration-[1100ms] delay-200 ease-out ${
            activo
              ? "translate-x-0 opacity-100"
              : "translate-x-12 opacity-0"
          }`}
        >
          {/* Paisaje */}
          <div className="relative mb-4 h-32 w-full overflow-hidden rounded-lg sm:mb-6 sm:h-72">
            <Image
              src={vino.paisaje}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 40vw, 55vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent"
            />
          </div>

          <p className="text-[0.6rem] font-medium uppercase tracking-[0.15em] text-primary sm:text-[0.7rem] sm:tracking-[0.18em]">
            {vino.varietal}
          </p>
          <h3 className="mt-1 font-heading text-xl font-semibold leading-tight sm:mt-1.5 sm:text-4xl">
            {vino.nombre}
          </h3>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
            {vino.descripcion}
          </p>

          <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
            {vino.distinciones.map((d) => (
              <li
                key={d}
                className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[0.6rem] font-semibold text-foreground sm:px-3 sm:py-1 sm:text-xs"
              >
                {d}
              </li>
            ))}
          </ul>

          {/* Botón al vino (provisional: lleva al catálogo hasta tener la página
              individual de cada etiqueta). */}
          <Link
            href="/productos"
            className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:mt-8 sm:h-12 sm:gap-2 sm:px-7 sm:text-base"
          >
            Ver vino
            <ArrowRight className="size-3.5 sm:size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
