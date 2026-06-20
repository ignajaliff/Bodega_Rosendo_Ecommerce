import type { CSSProperties } from "react";

// Acento decorativo que brota detrás de una botella al hover, distinto por
// línea. Para dar realismo se usa PROFUNDIDAD: capa trasera (chica, difusa,
// desenfocada) y capa frontal (grande, nítida), con desenfoque de movimiento y
// variación orgánica en tamaño/rotación/tiempo. Se dispara con `.group:hover`
// (keyframes en globals.css).
//
// Uso: dentro de un contenedor `group relative`, detrás de la botella.

export type ElementoCosecha = "tierra" | "petalos" | "chispas" | "plumas";

type Particula = {
  tx: string;
  ty: string;
  delay: number;
  size: number;
  rot: number;
  maxOp: number;
  blur: number; // desenfoque en px (profundidad / motion blur)
};

function varStyle(p: Particula): CSSProperties {
  return {
    width: `${p.size}px`,
    height: `${p.size}px`,
    filter: p.blur ? `blur(${p.blur}px)` : undefined,
    ["--tx" as string]: p.tx,
    ["--ty" as string]: p.ty,
    ["--rot" as string]: `${p.rot}deg`,
    ["--delay" as string]: `${p.delay}ms`,
    ["--max-op" as string]: `${p.maxOp}`,
  };
}

// "Ruido" determinista por índice (sin Math.random, estable en SSR) para dar
// variación orgánica a posición/tamaño/tiempo.
function jitter(i: number, seed: number) {
  const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return v - Math.floor(v); // 0..1
}

// Anillo base de direcciones (se les aplica un radio variable por capa).
const DIRS = [
  [-1, -0.35], [1, -0.5], [-0.9, 0.6], [1, 0.7], [-0.12, -1], [0.25, 0.95],
  [-1.2, 0.18], [1.2, 0.1], [0.6, -0.85], [-0.66, -0.78], [-0.48, 0.9],
  [0.7, 0.83], [0.95, 0.4], [-0.95, -0.1], [0.1, 0.9], [-0.3, -0.92],
];

// Genera N partículas en una "capa" de profundidad (back = lejos/difuso,
// front = cerca/nítido).
function capa(
  n: number,
  opts: {
    radio: number;
    size: [number, number];
    blur: number;
    op: number;
    seed: number;
    rotar?: boolean;
  }
): Particula[] {
  const out: Particula[] = [];
  for (let i = 0; i < n; i++) {
    const d = DIRS[i % DIRS.length];
    const jr = 0.7 + jitter(i, opts.seed) * 0.6; // 0.7..1.3 del radio
    const js = jitter(i, opts.seed + 5); // 0..1 tamaño
    const tx = Math.round(d[0] * opts.radio * jr);
    const ty = Math.round(d[1] * opts.radio * jr);
    out.push({
      tx: `${tx}px`,
      ty: `${ty}px`,
      delay: Math.round(jitter(i, opts.seed + 9) * 180),
      size: Math.round(opts.size[0] + js * (opts.size[1] - opts.size[0])),
      rot: opts.rotar ? Math.round(jitter(i, opts.seed + 3) * 360) : 0,
      maxOp: opts.op - jitter(i, opts.seed + 1) * 0.2,
      blur: opts.blur + jitter(i, opts.seed + 7) * opts.blur,
    });
  }
  return out;
}

// ── Formas por elemento (con sombras/luces para volumen) ───────────────────

function Petalo({ size, rot }: { size: number; rot: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <path d="M16 3c6 4 9 9 9 14 0 6-4 10-9 12-5-2-9-6-9-12 0-5 3-10 9-14z" fill="url(#petaloGrad)" />
      {/* sombra interna para volumen */}
      <path d="M16 3c6 4 9 9 9 14 0 6-4 10-9 12 2-6 2-20 0-26z" fill="#000" opacity="0.12" />
      <path d="M16 6c0 8 0 16 0 21" stroke="#9a5a6a" strokeWidth="0.6" opacity="0.4" strokeLinecap="round" />
      <defs>
        <linearGradient id="petaloGrad" x1="8" y1="4" x2="24" y2="28">
          <stop offset="0" stopColor="#f0d5db" />
          <stop offset="0.55" stopColor="#d9a3af" />
          <stop offset="1" stopColor="#b67d8b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Jamaaz: florcita de lavanda (cinco pétalos) en tonos violeta/morado, en lugar
// de las chispas doradas — combina con su etiqueta morada.
function Lavanda({ size, rot }: { size: number; rot: number }) {
  const petalos = [0, 72, 144, 216, 288]; // 5 pétalos
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      {/* halo tenue */}
      <circle cx="12" cy="12" r="10" fill="url(#lavGlow)" opacity="0.55" />
      <g>
        {petalos.map((a) => (
          <ellipse
            key={a}
            cx="12"
            cy="6"
            rx="2.6"
            ry="5"
            fill="url(#lavGrad)"
            transform={`rotate(${a} 12 12)`}
          />
        ))}
      </g>
      {/* centro */}
      <circle cx="12" cy="12" r="2.2" fill="#f2e9a0" />
      <circle cx="12" cy="12" r="1" fill="#caa83c" />
      <defs>
        <linearGradient id="lavGrad" x1="12" y1="1" x2="12" y2="11">
          <stop offset="0" stopColor="#c9a6e8" />
          <stop offset="0.6" stopColor="#9b6fd1" />
          <stop offset="1" stopColor="#6f44a8" />
        </linearGradient>
        <radialGradient id="lavGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#b98fe0" />
          <stop offset="1" stopColor="#b98fe0" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Pluma({ size, rot }: { size: number; rot: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <path d="M24 5c2 6-1 13-6 18-3 3-7 5-11 6 1-4 3-8 6-11 4-5 9-9 11-13z" fill="url(#plumaGrad)" />
      <path d="M24 5c2 6-1 13-6 18-2 2-4 3.5-6 4.6 3-4 6-12 6-18 0-2 0-3 0-4z" fill="#000" opacity="0.1" />
      <path d="M22 8C18 13 13 18 8 24" stroke="#5f5544" strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
      <g stroke="#8a7d62" strokeWidth="0.5" opacity="0.45" strokeLinecap="round">
        <path d="M20 10l-4 1.4M18 13l-4 1.4M16 16l-4 1.4M14 19l-4 1.4" />
      </g>
      <defs>
        <linearGradient id="plumaGrad" x1="8" y1="6" x2="24" y2="28">
          <stop offset="0" stopColor="#e3dac4" />
          <stop offset="0.6" stopColor="#b8ab8c" />
          <stop offset="1" stopColor="#8f8067" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ── Capas por tipo: back (difusa) + front (nítida) + acento ─────────────────

// Radios cortos: la explosión queda abrazada al vino, sin invadir las botellas
// vecinas. Mayor cantidad de partículas para una nube más densa.
function tierra() {
  const back = capa(16, { radio: 56, size: [4, 7], blur: 2.5, op: 0.5, seed: 1 });
  const front = capa(18, { radio: 82, size: [6, 13], blur: 0, op: 0.8, seed: 2 });
  return { back, front, rotar: false };
}
function petalosCfg() {
  const back = capa(11, { radio: 54, size: [11, 16], blur: 2, op: 0.55, seed: 3, rotar: true });
  const front = capa(12, { radio: 84, size: [18, 27], blur: 0, op: 0.85, seed: 4, rotar: true });
  return { back, front, rotar: true };
}
function chispasCfg() {
  const back = capa(14, { radio: 56, size: [7, 11], blur: 1.8, op: 0.55, seed: 5, rotar: true });
  const front = capa(15, { radio: 86, size: [11, 18], blur: 0, op: 0.9, seed: 6, rotar: true });
  return { back, front, rotar: true };
}
function plumasCfg() {
  const back = capa(10, { radio: 54, size: [13, 18], blur: 2, op: 0.5, seed: 7, rotar: true });
  const front = capa(12, { radio: 86, size: [20, 30], blur: 0, op: 0.8, seed: 8, rotar: true });
  return { back, front, rotar: true };
}

function CapaTierra({ list }: { list: Particula[] }) {
  return (
    <>
      {list.map((p, i) => (
        <span
          key={i}
          className="cosecha-particula rounded-full"
          style={{
            ...varStyle(p),
            background:
              "radial-gradient(circle at 35% 28%, #b08653 0%, #7a5630 45%, #3f2c16 100%)",
            boxShadow: "inset -1px -1px 2px rgba(0,0,0,0.35)",
          }}
        />
      ))}
    </>
  );
}

export function CosechaBurst({ tipo }: { tipo: ElementoCosecha }) {
  let back: Particula[] = [];
  let front: Particula[] = [];
  let Forma: ((p: { size: number; rot: number }) => React.JSX.Element) | null = null;

  if (tipo === "tierra") ({ back, front } = tierra());
  if (tipo === "petalos") { ({ back, front } = petalosCfg()); Forma = Petalo; }
  if (tipo === "chispas") { ({ back, front } = chispasCfg()); Forma = Lavanda; }
  if (tipo === "plumas") { ({ back, front } = plumasCfg()); Forma = Pluma; }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
      {/* CAPA TRASERA: lejana, difusa, desenfocada */}
      {tipo === "tierra"
        ? <CapaTierra list={back} />
        : back.map((p, i) =>
            Forma ? (
              <span key={`b-${i}`} className="cosecha-particula" style={varStyle(p)}>
                <Forma size={p.size} rot={p.rot} />
              </span>
            ) : null
          )}

      {/* CAPA FRONTAL: cercana, grande, nítida */}
      {tipo === "tierra"
        ? <CapaTierra list={front} />
        : front.map((p, i) =>
            Forma ? (
              <span key={`f-${i}`} className="cosecha-particula" style={varStyle(p)}>
                <Forma size={p.size} rot={p.rot} />
              </span>
            ) : null
          )}
    </div>
  );
}
