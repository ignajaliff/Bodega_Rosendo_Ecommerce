"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

const NAV_IZQUIERDA = [
  { href: "/#vinos", label: "Nuestros Vinos" },
  { href: "/#premiados", label: "Premiados" },
] as const;

const NAV_DERECHA = [
  { href: "/#historia", label: "La Bodega" },
  { href: "/#contacto", label: "Contacto" },
] as const;

export function Header() {
  // hayHero: solo la landing tiene un Hero a pantalla bajo el header. En el
  // resto de las páginas el header debe ser sólido desde el inicio (y no flotar
  // transparente sobre fondo claro).
  const [hayHero, setHayHero] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    setHayHero(!!hero);

    const onScroll = () => {
      // Sin Hero → siempre sólido. Con Hero → transparente hasta pasarlo.
      if (!hero) {
        setScrolled(true);
        return;
      }
      setScrolled(window.scrollY > hero.offsetHeight - 64);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Con Hero: fixed (flota sobre el Hero). Sin Hero: sticky (reserva su espacio,
  // así no tapa el contenido de la página).
  const solido = scrolled || !hayHero;

  return (
    <header
      className={`top-0 z-50 w-full text-ink-foreground transition-colors duration-300 ${
        hayHero ? "fixed" : "sticky"
      } ${
        solido
          ? "border-b border-white/10 bg-ink shadow-lg shadow-ink/20"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-3 items-center px-4 sm:px-6">
        <nav
          aria-label="Navegación izquierda"
          className="hidden items-center gap-7 justify-self-start md:flex"
        >
          {NAV_IZQUIERDA.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-foreground/75 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          aria-label="Don Rosendo Wines — Inicio"
          className="justify-self-center"
        >
          <Image
            src="/logo.png"
            alt="Don Rosendo Wines"
            width={314}
            height={58}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <div className="flex items-center gap-7 justify-self-end">
          <nav
            aria-label="Navegación derecha"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_DERECHA.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-foreground/75 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/carrito"
            aria-label="Ver carrito"
            className="inline-flex size-9 items-center justify-center rounded-md border border-white/15 text-ink-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ShoppingBag className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </header>
  );
}
