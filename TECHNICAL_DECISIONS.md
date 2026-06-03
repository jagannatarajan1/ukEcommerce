# Pizza Ordering Platform - Technical Decisions

## Product Context

We are building a responsive pizza ordering web app with three main areas:

1. **Customer ordering page** - browse catalog, view recommendations, customize pizzas, add to cart, and place delivery or collection orders as a guest.
2. **Staff order receiving page** - view and manage incoming orders in real time.
3. **Admin page** - login-protected area for catalog management, orders, invoices/order records, and basic dashboard.

The first version is for a **single shop**. It supports guest delivery and collection ordering, staff/admin order progress updates, and offline payment initially; online payments will be added later.

---

## 1. Repository Structure

### Decision

Use a **TypeScript monorepo** with **Turborepo** and **pnpm workspaces**.

Start with one main web app:

```txt
apps/web
```

and shared packages:

```txt
packages/ui
packages/db
packages/validators
packages/types
```

### Recommended Structure

```txt
pizza-platform/
  apps/
    web/
      app/
        page.tsx
        checkout/
        order-confirmation/
        staff/
          orders/
        admin/
          dashboard/
          catalog/
          orders/
          invoices/
      components/
      actions/
      lib/
      middleware.ts
      package.json

  packages/
    ui/
    db/
      prisma/
        schema.prisma
      src/
        client.ts
    validators/
    types/

  package.json
  turbo.json
  pnpm-workspace.yaml
```

### Reason

This keeps the MVP simple while making it easier to split customer, staff, and admin apps later if needed.

---

## 2. Frontend Framework

### Decision

Use:

```txt
Next.js App Router + TypeScript
```

### Supporting Libraries

```txt
Tailwind CSS
Base UI
CVA
React Hook Form
Zod
Zustand
TanStack Query
```

### Routing Plan

Public customer routes:

```txt
/                         # catalog/menu
/checkout                 # guest checkout
/order-confirmation/:id   # order confirmation
```

Staff routes:

```txt
/staff/orders
```

Admin routes:

```txt
/admin/dashboard
/admin/catalog
/admin/orders
/admin/invoices
```

Auth routes:

```txt
/login
/logout
```

### State Management

- Use **Zustand** for cart state.
- Persist cart in local storage.
- Use **TanStack Query** where client-side refetch/realtime invalidation is needed.
- Use Server Components and Server Actions where appropriate.

---

## 3. Backend/API Approach

### Decision

Use:

```txt
Next.js Server Actions + Route Handlers
```

backed by Supabase services.

### Backend Responsibilities

Customer order placement:

- Validate customer details.
- Validate selected products/customizations.
- Recalculate prices on the server.
- Create order, order items, and selected customization records.

Catalog management:

- Create/edit/delete products.
- Mark products available/unavailable.
- Mark products out of stock.
- Manage customization groups and options.

Staff order management:

- Accept orders.
- Mark preparing.
- Mark ready for collection.
- Mark out for delivery.
- Mark delivered or collected.
- Cancel orders.
- Mark payment as paid/unpaid.

### Important Rule

Never trust client-side cart prices. The server must recalculate prices from database records.

---

## 4. Database

### Decision

Use:

```txt
Supabase Postgres + Prisma ORM
```

### Reasons

- Postgres fits the relational product model.
- Supabase provides managed Postgres, Auth, Realtime, and Storage.
- Prisma gives type-safe database access and migrations.

### Money Handling

Store money as integers in the smallest currency unit.

Example:

```txt
1299 = £12.99
```

Do not use floats for money.

### Multi-Shop Readiness

All core records should include:

```txt
shopId
```

This includes products, orders, categories, invoices, staff memberships, and customization data.

### Core Tables

```txt
shops
app_users
shop_memberships
categories
products
customization_groups
customization_options
orders
order_items
order_item_customizations
invoices
```

### Order Statuses

```txt
new
accepted
preparing
ready_for_collection
out_for_delivery
delivered
collected
cancelled
```

### Payment

MVP payment method:

```txt
pay_in_store
```

Payment statuses:

```txt
unpaid
paid
```

---

## 5. Realtime Architecture

### Decision

Use:

```txt
Supabase Realtime + TanStack Query invalidation/refetch
```

### Realtime Use Cases

MVP:

- New orders appear instantly on staff order board.
- Order status updates appear instantly.
- Admin order/dashboard data can refresh when orders change.

Optional MVP/future:

- Product availability updates on customer page.

### Pattern

1. Staff/admin page fetches orders with TanStack Query.
2. Page subscribes to Supabase Realtime changes on `orders` scoped by `shopId`.
3. On insert/update/delete event, invalidate the relevant query.
4. Query refetches latest data.

### Fallback

Realtime should not be the only source of truth. Include:

- Initial fetch.
- Realtime subscription.
- Periodic refetch every 30-60 seconds.
- Manual refresh button.

---

## 6. Authentication and Authorization

### Decision

Use:

```txt
Supabase Auth + app_users + shop_memberships
```

### Customer Auth

Customers do **not** need accounts in MVP.

They can order as guests.

### Staff/Admin Auth

Staff and admin pages require login.

Roles:

```txt
admin
staff
```

### Access Rules

Public:

```txt
/
/checkout
/order-confirmation/*
/login
```

Staff:

```txt
/staff/*
```

Allowed roles:

```txt
admin
staff
```

Admin:

```txt
/admin/*
```

Allowed roles:

```txt
admin
```

### Server-Side Authorization

Every mutation must check:

- User is authenticated if required.
- User has an active shop membership.
- User role allows the action.
- User is operating only on their assigned `shopId`.

---

## 7. File/Image Storage

### Decision

Use:

```txt
Supabase Storage
```

### Buckets

MVP:

```txt
product-images
shop-assets
```

Future:

```txt
invoices
```

### Product Image Path Format

```txt
shops/{shopId}/products/{productId}/{filename}
```

### Access

- Product images can be public.
- Invoice PDFs should be private when added later.

### Image Rules

Recommended validation:

```txt
Allowed types: jpg, jpeg, png, webp
Max size: 2-5 MB
Recommended ratio: 1:1 or 4:3
```

Use `next/image` for optimized display.

---

## 8. Hosting and Infrastructure

### Decision

Use:

```txt
Vercel + Supabase + Hostinger DNS + GitHub
```

### Responsibilities

```txt
Vercel      - Next.js app hosting
Supabase    - Postgres, Auth, Realtime, Storage
Hostinger   - Domain/DNS management
GitHub      - Source code repository
```

### Domain Setup

The domain may be purchased through Hostinger. Keep DNS in Hostinger initially and point records to Vercel.

Typical records:

```txt
A      @      76.76.21.21
CNAME  www    cname.vercel-dns.com
```

### Environment Variables

Vercel will need:

```txt
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
DATABASE_URL
DIRECT_URL
```

Important:

- `NEXT_PUBLIC_*` values are safe for the browser.
- `SUPABASE_SERVICE_ROLE_KEY` must remain server-only.

---

## 9. CI/CD

### Decision

Use:

```txt
GitHub + Vercel auto-deploy + manual Prisma production migrations initially
```

### Branch Strategy

Recommended:

```txt
main      -> production
develop   -> staging/testing
feature/* -> feature work
```

For early MVP, this can be simplified to:

```txt
feature/* -> PR -> main
```

### CI Checks

Run before merge:

```txt
lint
typecheck
build
```

Add tests later.

### Turborepo Script Rule

Root `package.json` should only delegate to Turbo:

```json
{
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "lint": "turbo run lint",
    "typecheck": "turbo run typecheck",
    "test": "turbo run test"
  }
}
```

Each package/app owns its own actual task scripts.

### Database Migrations

Use Prisma migrations.

Local development:

```bash
prisma migrate dev
```

Production/staging:

```bash
prisma migrate deploy
```

Do not use `prisma db push` for production.

For MVP, run production migrations manually before/alongside deployment. Automate later with GitHub Actions.

---

## 10. Environments

### Decision

Support:

```txt
local
staging
production
```

### Early Development

Can start with:

```txt
local + one Supabase project
```

### Before Launch

Use separate Supabase projects:

```txt
pizza-staging
pizza-prod
```

This prevents testing from affecting real customer orders.

### Suggested Mapping

```txt
local       -> local development
staging     -> develop branch / staging domain
production  -> main branch / live domain
```

---

## 11. Explicitly Deferred for Now

The following are intentionally not part of the current technical scope:

```txt
Monitoring
Logging platform
Error tracking
Advanced analytics
Online payments
Customer accounts
Delivery management
Invoice PDF downloads
Loyalty system
Multi-branch admin UI
```

Some of these can be added in later phases.

---

## 12. UI System Update

The UI primitive library is **Base UI** using the current package:

```txt
@base-ui/react
```

Do not use the deprecated package:

```txt
@base-ui-components/react
```

Do not introduce Radix/shadcn primitives unless we explicitly revisit the UI decision. Shared visual primitives should live in:

```txt
packages/ui/src/components
```

Current primitives include Button, Card, Input, Label, Textarea, Select, Badge, Table, Dialog, and Toast.

---

## Current Final Stack

```txt
Repo:              Turborepo monorepo
Package manager:   pnpm
Language:          TypeScript
Frontend:          Next.js App Router
UI:                Tailwind CSS + Base UI + CVA
Forms:             React Hook Form + Zod
Client state:      Zustand
Server data:       Server Components, Server Actions, TanStack Query
Backend:           Next.js Server Actions + Route Handlers
Database:          Supabase Postgres
ORM:               Prisma
Realtime:          Supabase Realtime
Auth:              Supabase Auth
Storage:           Supabase Storage
Hosting:           Vercel
Domain/DNS:        Hostinger
Repo/CI:           GitHub + Vercel auto-deploy
```
