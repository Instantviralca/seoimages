# Architecture

## Implemented foundation
- Next.js App Router with locale-prefixed routes.
- React server components by default; client components only for browser interaction.
- Tailwind CSS v4.
- next-intl message files for English and Urdu.
- Locale controls HTML `lang` and `dir`; Urdu is RTL.
- Zod environment schemas separate server-only and public variables.

## Planned systems
- PostgreSQL with Drizzle for users, projects, batches, images, subscriptions, and usage.
- Auth.js with email/password or a secure credential provider plus Google OAuth.
- Cloudflare R2 with signed URLs. Original and optimized files use separate immutable key prefixes.
- Sharp/libvips in a worker service for compression, resizing, and WebP conversion.
- Durable job processing; evaluate Inngest versus BullMQ/Redis at implementation time.
- Vision AI behind an internal provider interface.
- Stripe subscriptions, portal, webhooks, credits, and idempotent usage updates.

## Security boundaries
- Never expose storage credentials, database URLs, AI keys, or Stripe secrets to clients.
- Validate MIME signatures, dimensions, limits, and file names server-side.
- Never mutate originals.
- Use signed, expiring upload and download URLs.

## Folder direction
- `src/app`: routes and layouts
- `src/components`: reusable UI
- `src/i18n`: routing/navigation/request config
- `src/messages`: locale messages
- `src/lib`: shared server/client-safe utilities
- Future: `src/db`, `src/server`, `src/workers`, `src/services`

## Authentication status
Not implemented. Dashboard protection is intentionally pending and is the next contained task after database setup decisions.
