"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_IZQUIERDA = [
  { href: "/#vinos", label: "Nuestros Vinos" },
  { href: "/#premiados", label: "Premiados" },
] as const;

const NAV_DERECHA = [
  { href: "/#historia", label: "La Bodega" },
  { href: "/#contacto", label: "Contacto" },
] as const;

const NAV_TODOS = [...NAV_IZQUIERDA, ...NAV_DERECHA] as const;

export function Header() {
  // Solo la landing tiene Hero (el header flota transparente sobre él y se
  // vuelve sólido al scrollear, vía CSS scroll-timeline en globals.css). En
  // páginas internas no hay Hero → header sólido desde el inicio.
  // Arrancamos en `false` (sólido) para que las páginas sin Hero NUNCA muestren
  // un parpadeo transparente sobre fondo claro; el efecto activa solo si en el
  // primer paint hay un [data-hero] en el DOM.
  const [hayHero, setHayHero] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  // useLayoutEffect corre antes del primer paint visible → sin parpadeo: en la
  // landing arranca transparente, en las demás páginas arranca sólido.
  const useIsoLayoutEffect =
    typeof window !== "undefined" ? useLayoutEffect : useEffect;
  useIsoLayoutEffect(() => {
    setHayHero(!!document.querySelector("[data-hero]"));
  }, []);

  return (
    <header
      data-hero-header={hayHero ? "true" : undefined}
      className={`top-0 z-50 w-full text-ink-foreground ${
        hayHero ? "site-header-hero fixed" : "sticky border-b border-white/10 bg-ink shadow-lg shadow-ink/20"
      } ${menuAbierto ? "!bg-ink" : ""}`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-3">
        {/* Izquierda: nav (desktop) / hamburguesa (móvil) */}
        <div className="flex items-center lg:justify-self-start">
          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            className="inline-flex size-9 items-center justify-center rounded-md text-ink-foreground transition-colors hover:text-gold lg:hidden"
          >
            {menuAbierto ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
          <nav
            aria-label="Navegación izquierda"
            className="hidden items-center gap-7 lg:flex"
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
        </div>

        {/* Centro: logo */}
        <Link
          href="/"
          aria-label="Don Rosendo Wines — Inicio"
          className="lg:justify-self-center"
        >
          <Image
            src="/logo.png"
            alt="Don Rosendo Wines"
            width={314}
            height={58}
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        {/* Derecha: nav (desktop) + carrito */}
        <div className="flex items-center gap-7 lg:justify-self-end">
          <nav
            aria-label="Navegación derecha"
            className="hidden items-center gap-7 lg:flex"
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

      {/* Menú desplegable móvil */}
      {menuAbierto && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-ink lg:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-4 py-2 sm:px-6">
            {NAV_TODOS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuAbierto(false)}
                  className="block py-3 text-base font-medium text-ink-foreground/85 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
