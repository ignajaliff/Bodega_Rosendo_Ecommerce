import { Award, Leaf, ShieldCheck, Truck } from "lucide-react";

const ITEMS = [
  { icon: Truck, label: "Envíos a todo el país" },
  { icon: Award, label: "Vinos medallados" },
  { icon: Leaf, label: "Bodega eco-certificada" },
  { icon: ShieldCheck, label: "Compra 100% segura" },
] as const;

export function TrustBar() {
  return (
    <section aria-label="Por qué elegirnos" className="border-b bg-card">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-6 sm:gap-4 sm:px-6">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex flex-1 items-center justify-center gap-1.5 px-1 py-1 text-center sm:gap-3 sm:px-2 sm:py-3"
          >
            <Icon
              className="size-4 shrink-0 text-primary sm:size-5"
              aria-hidden
            />
            <span className="text-[0.65rem] font-medium leading-tight text-foreground sm:text-sm">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
