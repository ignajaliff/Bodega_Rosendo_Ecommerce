# CLAUDE.md — Hoja de ruta del proyecto (Next.js E-commerce)

> Este archivo es leído automáticamente por Claude al iniciar cualquier conversación en este proyecto.
> Contiene el contexto del sistema, las decisiones tomadas y el estado actual del desarrollo.
> **Mantenerlo actualizado es obligatorio** — es la memoria del proyecto entre sesiones.

---

## Proyecto

**Nombre**: Bodega Don Rosendo
**Tipo**: E-commerce a medida
**Cliente**: Bodega Don Rosendo
**Desarrollado por**: Nuvvora
**Inicio**: 2026-06-17

### Descripción del sistema

Tienda online de Don Rosendo Wines: venta de vinos de autor al consumidor final.
Catálogo de etiquetas (por línea/varietal), carrito, checkout con Mercado Pago y
panel de administración de productos y órdenes.

### Datos de marca / cliente (sitio de referencia: donrosendowines.com)

* **Marca**: Don Rosendo Wines — tagline "Vinos auténticos".
* **Terroir**: al pie de la Cordillera de los Andes, Cruz de Piedra, Maipú, Mendoza. Entorno natural, libre de contaminación.
* **Líneas de vino**: Don Rosendo (insignia), Doña Fina, Jamaaz, Picabuey.
* **Vinos mencionados**: Select Malbec 2013, Select 2015, Barrel Select Malbec, Estate Gran Corte.
* **Distinciones reales**: Select Malbec 2013 y Select 2015 catados por Andreas Larsson (Mejor Sommelier del Mundo); vinos medallados; certificaciones USDA, OIA, Kosher, Eco-friendly.
* **Contacto**: Zapata 399, Cruz de Piedra, Maipú, Mendoza · info@donrosendowines.com · ventas@donrosendowines.com · Instagram @donrosendowines.
* **Assets**: `public/logo.png` (logo blanco 314×58, fondos oscuros) · `public/videonosotros.mp4` (4.4 MB, embebido en Historia, autoplay/muted/loop) · etiquetas de las 4 líneas en `public/linea-{don-rosendo,dona-fina,jamaaz,picabuey}.png` (~277×354, usadas en WineLines). Falta foto del hero (la pintura del jinete).
* **Copy provisional**: descripciones por línea en `WineLines.tsx` y headline del hero son provisionales — refinar con el cliente.

---

## Reglas del proyecto

Este proyecto respeta estrictamente los siguientes documentos. Leerlos antes de hacer cualquier cambio:

* [ai-pmp/rules.txt](ai-pmp/rules.txt) — Stack, arquitectura Server-first y reglas de código
* [ai-pmp/frontend-rules.txt](ai-pmp/frontend-rules.txt) — Server/Client Components, formularios, estado, RBAC, SEO
* [ai-pmp/supabase-rules.txt](ai-pmp/supabase-rules.txt) — @supabase/ssr, RLS, seguridad, queries
* [ai-pmp/ecommerce-rules.txt](ai-pmp/ecommerce-rules.txt) — Catálogo, carrito, checkout, stock, órdenes
* [ai-pmp/payments-rules.txt](ai-pmp/payments-rules.txt) — Integración y seguridad de Mercado Pago
* [ai-pmp/error-handling.txt](ai-pmp/error-handling.txt) — Manejo de errores y estados de carga
* [ai-pmp/naming-rules.txt](ai-pmp/naming-rules.txt) — Convenciones de nombres
* [ai-pmp/git-rules.txt](ai-pmp/git-rules.txt) — Commits y ramas

---

## Stack del proyecto

* Next.js 16.2.9 (App Router) + React 19.2.4 + TypeScript strict
* Turbopack (bundler por defecto)
* Tailwind CSS v4 (`@tailwindcss/postcss`) + shadcn/ui (estilo `base-nova`, sobre Base UI) + lucide-react (v1.x: **sin iconos de marca** — usar SVG inline)
* Fuente de títulos: Cormorant Garamond (serif, `--font-serif` → token `font-heading`); cuerpo: Geist
* Supabase (auth + base de datos + storage) vía `@supabase/ssr` — **MCP conectado** (proyecto `vgihdaincgpkglgbwtxe`, región `sa-east-1`, Postgres 17). Cliente `@supabase/ssr` **aún no instalado en el código**.
* TanStack React Query (solo cliente: carrito, interactividad) — **aún no instalado**
* React Hook Form + Zod — **aún no instalado**
* Mercado Pago (Checkout Pro) — **aún no instalado**

> Nomenclatura de keys de Supabase usada en este proyecto: **publishable / secret** (`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` + `SUPABASE_SECRET_KEY`). Valores en `.env.local` (gitignored).

---

## Comandos

```
npm run dev          → servidor de desarrollo (Turbopack)
npm run build        → build de producción (debe pasar sin errores antes de entregar)
npx tsc --noEmit     → verificación de tipos (correr antes de entregar cualquier cambio)
npm run lint         → linter
```

---

## Módulos del sistema

| Módulo | Estado | Tablas Supabase | Notas |
|--------|--------|-----------------|-------|
| Landing | UI lista | — | Hero, TrustBar, Líneas, Historia, Distinciones (+2 videos YT), Vinos Premiados, CTA final, Footer |
| Auth | DB lista (sin UI) | user_roles | Tabla + RLS + tiene_rol + handle_new_user creados; falta login/signup |
| Catálogo | UI lista | productos, categorias | `/productos` (listado+filtro) y `/productos/[slug]` (ISR+JSON-LD) con datos de ejemplo |
| Carrito | Pendiente | — | estado de cliente; hoy `AgregarAlCarrito` es demo |
| Checkout / Pagos | Pendiente | ordenes, items_orden | Mercado Pago |
| Admin | Pendiente | — | protegido por rol |

Estados: `Pendiente` / `En desarrollo` / `UI lista` / `Completo`

---

## Base de datos — Tablas creadas

```
- user_roles  → id (FK auth.users), nombre, rol (admin/gerente/cliente), RLS: lee solo su fila
- categorias  → slug (unique), nombre, descripcion, orden  (las 4 líneas de vino)
- productos   → slug (unique), nombre, descripcion, precio numeric(12,2), stock int,
                activo, premiado, varietal, anio, imagen_url, categoria_id (FK categorias)
```

Proyecto Supabase: `vgihdaincgpkglgbwtxe` (Bodega Don Rosendo, sa-east-1).

**RLS / seguridad** (advisors en 0 alertas):
* Helper `tiene_rol()` vive en el esquema **`private`** (no expuesto por la API); EXECUTE solo para `authenticated`.
* `productos`/`categorias`: SELECT público (productos solo `activo = true`, **sin** llamar a `tiene_rol`); escritura `FOR ALL TO authenticated` con `tiene_rol('admin')` + `WITH CHECK`.
* `handle_new_user` y `rls_auto_enable` (event trigger `ensure_rls`, auto-activa RLS): EXECUTE revocado del público.
* Event trigger `ensure_rls` venía pre-creado en el proyecto.

---

## Roles del sistema

| Rol | Permisos |
|-----|----------|
| admin | Acceso total: productos, órdenes, usuarios |
| gerente | [definir] |
| cliente | Comprar, ver sus propias órdenes |

**Alta de usuarios**: signup abierto crea rol `cliente` (trigger `handle_new_user`). El admin sube roles desde el dashboard / service key.

---

## Checklist de seguridad

- [ ] Tabla `user_roles` con RLS propio: nadie modifica su rol desde el cliente
- [ ] Función `tiene_rol()` con `SECURITY DEFINER`
- [ ] Trigger `handle_new_user` (rol por defecto: `cliente`)
- [ ] Autorización en el DAL con `getUser()` (NUNCA `getSession()`)
- [ ] `proxy.ts` usado solo para redirects de UX, no como barrera de seguridad
- [ ] Toda tabla nueva: RLS + `WITH CHECK` en escritura
- [ ] Toda tabla nueva: trigger `updated_at` + constraints SQL
- [ ] Dinero en `numeric(12,2)` — nunca float
- [ ] Total de orden recalculado en el server, nunca del cliente
- [ ] Stock descontado solo tras pago aprobado, de forma atómica
- [ ] Webhook de Mercado Pago: firma validada + re-consulta del pago + idempotente
- [ ] Secretos (access token MP, service key) sin prefijo `NEXT_PUBLIC_`
- [ ] Después de cada cambio de schema: correr `get_advisors` del MCP

---

## Decisiones técnicas tomadas

* **shadcn/ui** instalado con el estilo `base-nova` (usa primitivas de **Base UI**, no Radix) + iconos `lucide-react`. `baseColor: neutral`, CSS variables en oklch.
  * El `Button` usa la prop `render` de Base UI para polimorfismo (no `asChild`). Para renderizar links con apariencia de botón se usa `buttonVariants()` + `<Link>` (ver `Hero.tsx`, `Header.tsx`).
* **Aliases de shadcn** alineados a la estructura del kit: `ui → @/shared/components/ui`, `components → @/shared/components`, `lib → @/lib`, `hooks → @/shared/hooks`, `utils → @/lib/utils`.
* **Estética de marca inyectada** (decisión del cliente, 2026-06-17): se reemplazó la paleta neutral de wireframing por el design system de Don Rosendo, editando **solo las variables CSS de `globals.css`** (no se hardcodean colores en componentes). Paleta terroir andino: base pergamino cálido, tinta azul-noche (`--ink`), primario vino bordó (`--primary`), acento oro/ocre (`--gold`). Tokens de marca extra: `ink`/`ink-foreground`, `gold`/`gold-foreground`.
* **Landing orientada a conversión** (pedido del cliente): estructura psicológica de venta — hero emocional con anclaje de autoridad, trust bar, líneas como puente al ecommerce, storytelling, prueba social (distinciones reales) y CTA final. Sin subpáginas todavía.
* La carpeta `KNOW - HOW NextJS Ecommerce/` es el **kit origen** (plantilla). Las 8 reglas se copiaron a `ai-pmp/` y este `CLAUDE.md` vive en la raíz.

---

## Estado actual del desarrollo

**Última sesión**: 2026-06-17
**Próximo paso**: reemplazar datos/fotos de ejemplo por reales (vía futuro admin) y construir el módulo Carrito; luego auth (login) y checkout con Mercado Pago.

**Lo que está funcionando**:
* Proyecto Next.js 16 + Tailwind v4 + shadcn/ui; estructura según `rules.txt`
* Design system de marca en `globals.css` (paleta vino/Andes vía tokens)
* **Landing completa** (`/`): Hero, TrustBar, WineLines, Historia (video), Distinciones (2 videos YT), VinosPremiados, CtaFinal, Footer. Header con logo centrado y nav a los costados.
* **Catálogo funcionando**: `/productos` (listado, header centrado, filtro por línea solo vía URL `?categoria=`, sin chips) y `/productos/[slug]` (detalle SSG + ISR 1h + JSON-LD + metadata). La landing (ISR 1h) tiene la sección Vinos Premiados **data-driven** (lee `premiado = true` de la DB y reusa `ProductoCard`).
* **Línea Don Rosendo: 12 vinos reales** con imágenes propias en `/public/*.png` (barrel select, gran corte, special selection, varietal, oak, organic, espumante…). Las otras 3 líneas (Doña Fina, Jamaaz, Picabuey) siguen con 1 producto de ejemplo c/u y el label de la línea como imagen.
* Supabase: clientes `browser` (`client.ts`), `server` (`server.ts`) y `public` (`public.ts`, sin cookies, para lecturas públicas/ISR). Tipos en `integrations/supabase/types.ts`.
* DB: `user_roles`, `categorias`, `productos` con RLS endurecido (advisors en 0).

**Lo que está pendiente**:
* Assets reales: foto del hero (la pintura) y fotos individuales de cada vino (hoy se usa el label de la línea como placeholder)
* `proxy.ts` (refresco de sesión) — se hará con el módulo de auth
* Carrito (estado de cliente); hoy `AgregarAlCarrito` es un demo sin persistencia
* Auth: login/signup + `requireRol()` en el DAL + layout `(admin)` protegido + panel admin (alta de productos)
* Checkout + Mercado Pago (tablas `ordenes`/`items_orden`, webhook)
* Header móvil: menú hamburguesa (la nav se oculta en mobile)
* Imágenes desde Supabase Storage → registrar dominio en `next.config.ts` (`images.remotePatterns`)

**Problemas conocidos o deuda técnica**:
* Ninguno

---

## Instrucciones para la IA

1. **Antes de escribir código**, leer los documentos de `ai-pmp/`.
2. **No empezar módulos nuevos** sin que el usuario lo indique.
3. **Antes de entregar**: correr `npx tsc --noEmit` y verificar imports/errores. Cambios grandes: `npm run build`.
4. **Server-first**: componentes Server por defecto; `"use client"` solo donde hay interactividad real, lo más abajo posible.
5. **Lecturas** vía DAL en Server Components; **mutaciones** vía Server Actions; **React Query** solo para cliente.
6. **Si hay ambigüedad**, preguntar antes de implementar.
7. **No agregar dependencias** fuera del stack sin consultar.
8. **Actualizar la tabla de módulos** al completar uno.
9. **Límite 300 líneas por archivo** — dividir si se supera.
10. **Nunca leer, imprimir ni commitear `.env`** ni secretos (access token MP, service key).
11. **Después de cambios de schema**, correr `get_advisors` del MCP y corregir alertas.
12. **El total de la orden y el stock se manejan en el server**; el webhook valida firma y re-consulta el pago.
13. **Al terminar una sesión**, actualizar "Estado actual del desarrollo".
