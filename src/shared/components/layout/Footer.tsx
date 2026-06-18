import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-ink-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-1">
          <Image
            src="/logo.png"
            alt="Don Rosendo Wines"
            width={314}
            height={58}
            className="h-8 w-auto"
          />
          <p className="max-w-xs text-sm text-ink-foreground/65">
            Vinos auténticos elaborados al pie de la Cordillera de los Andes, en
            Cruz de Piedra, Maipú, Mendoza.
          </p>
        </div>

        <nav aria-label="Tienda" className="space-y-3 text-sm">
          <p className="font-medium text-gold">Tienda</p>
          <Link
            href="/productos"
            className="block text-ink-foreground/70 hover:text-ink-foreground"
          >
            Nuestros Vinos
          </Link>
          <Link
            href="/carrito"
            className="block text-ink-foreground/70 hover:text-ink-foreground"
          >
            Carrito
          </Link>
        </nav>

        <nav aria-label="La Bodega" className="space-y-3 text-sm">
          <p className="font-medium text-gold">La Bodega</p>
          <Link
            href="/#historia"
            className="block text-ink-foreground/70 hover:text-ink-foreground"
          >
            Nuestra historia
          </Link>
          <Link
            href="/#distinciones"
            className="block text-ink-foreground/70 hover:text-ink-foreground"
          >
            Distinciones
          </Link>
        </nav>

        <div id="contacto" className="scroll-mt-16 space-y-3 text-sm">
          <p className="font-medium text-gold">Contacto</p>
          <p className="flex items-start gap-2 text-ink-foreground/70">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            Zapata 399, Cruz de Piedra, Maipú, Mendoza
          </p>
          <a
            href="mailto:ventas@donrosendowines.com"
            className="flex items-center gap-2 text-ink-foreground/70 hover:text-ink-foreground"
          >
            <Mail className="size-4 shrink-0" aria-hidden />
            ventas@donrosendowines.com
          </a>
          <a
            href="https://instagram.com/donrosendowines"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-ink-foreground/70 hover:text-ink-foreground"
          >
            <InstagramIcon className="size-4 shrink-0" />
            @donrosendowines
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ink-foreground/55 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© 2026 Don Rosendo Wines. Todos los derechos reservados.</span>
          <span>Beber con moderación. Prohibida su venta a menores de 18 años.</span>
        </div>
      </div>
    </footer>
  );
}
