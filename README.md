# ClaveID MVP

MVP de credenciales verificables para validación laboral (RH/reclutamiento).

> **Importante:** esta credencial **no sustituye** pasaporte, INE, licencia, CURP ni documentos oficiales gubernamentales.

## Estado actual
Implementadas **Fase 1 y Fase 2**:
- Stack final y arquitectura base.
- Proyecto Next.js + Prisma + PostgreSQL.
- Login por roles con sesión en base de datos.
- Rutas base para Issuer / Holder / Verifier.
- Modelo de datos MVP completo en Prisma.
- Seed demo coherente.

## Stack
- Next.js 15 (App Router)
- TypeScript estricto
- Tailwind CSS
- PostgreSQL
- Prisma ORM
- Zod

## Estructura
- `src/app`
- `src/components`
- `src/lib`
- `src/services`
- `src/repositories`
- `src/validators`
- `src/types`
- `prisma`
- `scripts`
- `docs`

## Configuración local
1. Copiar variables de entorno:
   ```bash
   cp .env.example .env
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Generar cliente Prisma:
   ```bash
   npx prisma generate
   ```
4. Ejecutar migración:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Cargar dataset demo:
   ```bash
   npx prisma db seed
   ```
6. Levantar servidor:
   ```bash
   npm run dev
   ```

## Credenciales demo
- Emisor
  - Email: `issuer@claveid.demo`
  - Password: `ClaveID123`
- Holder
  - Email: `holder@claveid.demo`
  - Password: `ClaveID123`
- Verifier
  - Email: `verifier@claveid.demo`
  - Password: `ClaveID123`

## Notas de roadmap
La emisión, presentación por QR/link, verificación detallada, revocación operativa e integridad con fallback UI se implementarán en fases siguientes.
