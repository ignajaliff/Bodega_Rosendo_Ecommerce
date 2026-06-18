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
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px overflow-hidden px-4 py-6 sm:px-6 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-3 px-2 py-3 text-center"
          >
            <Icon className="size-5 shrink-0 text-primary" aria-hidden />
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
