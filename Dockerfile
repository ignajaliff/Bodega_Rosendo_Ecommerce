# Imagen de producción para CapRover — Next.js 16 (App Router, output standalone).
# Build multi-stage: deps → builder → runner, para que la imagen final solo
# lleve el server compilado y las dependencias que realmente usa.

# ---------------------------------------------------------------- deps
FROM node:22-alpine AS deps
# libc6-compat: Alpine usa musl; algunos binarios nativos (sharp) esperan glibc.
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# ------------------------------------------------------------- builder
FROM node:22-alpine AS builder
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Las variables NEXT_PUBLIC_* se INCRUSTAN en el bundle durante `next build`,
# así que tienen que llegar como build args, no solo en runtime. CapRover pasa
# las Environment Variables de la app como --build-arg.
#
# MODO DEMO: el catálogo sale de `src/data/catalogo-demo.ts` (hardcodeado), así
# que el build NO necesita Supabase y las variables de abajo son opcionales.
# Cuando se reactive Supabase, `NEXT_PUBLIC_SUPABASE_URL` y
# `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` vuelven a ser obligatorias acá, porque
# el prerender del catálogo (generateStaticParams + ISR) consulta la base.
#
# OJO: `ENV VAR=$ARG` con el ARG sin pasar deja la variable como cadena VACÍA,
# no sin definir. Por eso `NEXT_PUBLIC_SITE_URL` lleva un default válido: sin él,
# `new URL("")` en el layout raíz rompía el build con "Invalid URL".
ARG NEXT_PUBLIC_APP_NAME="Don Rosendo Wines"
ARG NEXT_PUBLIC_SITE_URL="http://localhost:3000"
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

ENV NEXT_PUBLIC_APP_NAME=$NEXT_PUBLIC_APP_NAME \
    NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL \
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY \
    NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production

RUN npm run build

# -------------------------------------------------------------- runner
FROM node:22-alpine AS runner
RUN apk add --no-cache libc6-compat
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# No correr como root.
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# `.next` debe ser escribible: ahí guarda el caché de ISR (revalidate = 3600).
RUN mkdir -p .next/cache && chown -R nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

# server.js lo genera el output standalone de Next.
CMD ["node", "server.js"]
