"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  // Solo la landing tiene Hero: ahí el header flota transparente y se vuelve
  // sólido al scrollear. En páginas internas no hay Hero → sólido desde el
  // inicio. Arrancamos `hayHero=false` (sólido) para evitar parpadeo transparente
  // sobre fondo claro en las páginas internas.
  const [hayHero, setHayHero] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const pathname = usePathname();

  // Detección síncrona del Hero antes del primer paint (sin parpadeo). Se
  // re-ejecuta en cada cambio de ruta: el Header no se remonta entre páginas, así
  // que sin esto conservaría el estado de la página anterior (p. ej. quedaría
  // transparente al ir de la landing a /productos).
  const useIsoLayoutEffect =
    typeof window !== "undefined" ? useLayoutEffect : useEffect;
  useIsoLayoutEffect(() => {
    setHayHero(!!document.querySelector("[data-hero]"));
    setScrolled(false);
  }, [pathname]);

  // Scroll listener: en la landing, el header se vuelve sólido tras bajar ~60px.
  useEffect(() => {
    if (!hayHero) return;
    const onScroll = () => {
      const y =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setScrolled(y > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", onScroll);
    };
  }, [hayHero]);

  // Transparente solo si: hay Hero, no se scrolleó y el menú está cerrado.
  const solido = !hayHero || scrolled || menuAbierto;

  return (
    <header
      data-hero-header={hayHero ? "true" : undefined}
      className={`top-0 z-50 w-full text-ink-foreground transition-all duration-300 ${
        hayHero ? "fixed" : "sticky"
      } ${
        solido
          ? "border-b border-white/10 bg-ink shadow-lg shadow-ink/20"
          : "border-b border-transparent bg-transparent"
      }`}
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
