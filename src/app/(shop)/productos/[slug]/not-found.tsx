import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
      <h1 className="font-heading text-3xl font-semibold">
        No encontramos ese vino
      </h1>
      <p className="text-muted-foreground">
        Puede que ya no esté disponible o que el enlace sea incorrecto.
      </p>
      <Link
        href="/productos"
        className="mt-2 inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
      >
        Ver todos los vinos
      </Link>
    </div>
  );
}
