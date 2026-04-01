# ClaveID - Plan de Implementación MVP

## Fase 1 — Definición técnica cerrada

### Stack final aprobado
- Next.js 15 + TypeScript estricto + App Router.
- Tailwind CSS para UI demo simple.
- PostgreSQL + Prisma ORM.
- Auth simple con email/password + sesiones en DB (cookie httpOnly).
- Zod para validación de payloads.
- SHA-256 para hash de integridad mínima.

### Estructura de proyecto
- `src/app`: páginas y API routes.
- `src/components`: componentes de UI reutilizables.
- `src/lib`: utilerías base (prisma, sesión, hash).
- `src/services`: lógica de negocio.
- `src/repositories`: acceso a datos.
- `src/validators`: esquemas Zod.
- `src/types`: tipos de dominio.
- `prisma`: esquema y seed.
- `scripts`: scripts operativos.
- `docs`: documentación funcional y técnica.

### Riesgos técnicos reales
1. Dependencia de conexión a PostgreSQL para demo completa.
2. Sesiones en DB requieren limpieza periódica (se resolverá con expiración inicial).
3. Integridad externa (anchor) puede fallar: se implementará fallback local obligatorio.
4. Seguridad de contraseñas en MVP: hash simple para demo (mejora futura con algoritmo adaptativo).

---

## Fase 2 — Base funcional del producto (ejecución inmediata)

### Objetivos de implementación
1. Scaffold inicial del proyecto.
2. Configuración de base de datos + Prisma schema.
3. Auth base por roles (Issuer, Holder, Verifier).
4. Primeras rutas protegidas por rol.
5. Seed coherente con dataset demo.

### Entregables de Fase 2
- Proyecto compilable con estructura clara.
- Modelo de datos completo MVP en Prisma.
- Login funcional por rol con redirección.
- Dashboards base por rol.
- `.env.example` y README actualizado.

### No incluido aún en Fase 2
- Emisión completa de credenciales desde formulario.
- Presentación con link/QR.
- Verificación y revocación operativa.
- Logs en UI y flujo de consentimiento completo.

> Estas capacidades se implementarán en Fases 3 a 6 sin reabrir alcance.
