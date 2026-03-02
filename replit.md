# LIORZA - Luxury Perfume E-Commerce Platform

## Overview
LIORZA is a luxury perfume e-commerce platform built with Express + Vite + React. Features a minimal luxury design with black/white/beige palette, Playfair Display serif headings, and Inter body font.

## Tech Stack
- **Frontend**: React 18, TypeScript, TailwindCSS, Framer Motion, wouter, @tanstack/react-query, zustand
- **Backend**: Express 5, Node.js
- **Database**: PostgreSQL via Drizzle ORM
- **Auth**: JWT (bcryptjs + jsonwebtoken), HTTP-only cookies
- **Styling**: Luxury minimal (Playfair Display + Inter fonts)

## Architecture
```
client/src/
  App.tsx          - Main app with routing
  components/      - Header, Footer, ProductCard
  pages/           - Home, Collection, ProductDetail, Cart, Checkout, Login, Register, Account, Admin, NotFound
  hooks/           - use-auth (zustand store), use-toast
  lib/             - queryClient

server/
  index.ts         - Express server entry
  routes.ts        - All API routes
  auth.ts          - JWT auth middleware
  storage.ts       - Database storage layer (IStorage interface)
  db.ts            - Drizzle database connection
  seed.ts          - Seed data (6 perfumes, admin user, discount codes)

shared/
  schema.ts        - Drizzle schema + Zod validation
```

## Database Schema
- **users** - Authentication (email/password), roles (customer/admin)
- **products** - Perfumes with fragrance notes, categories, pricing
- **orders** - Order management with status tracking
- **order_items** - Line items per order
- **cart_items** - Shopping cart per user
- **discount_codes** - Promotional discount codes

## Key Features
- JWT auth with HTTP-only cookies
- Product catalog with category filtering
- Shopping cart with discount code support
- Checkout with Cash on Delivery
- Admin dashboard (products CRUD, orders, customers, discounts)
- Responsive luxury design

## Admin Access
- Email: admin@liorza.com
- Password: admin123

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection
- `SESSION_SECRET` - JWT signing secret

## Available Discount Codes
- WELCOME20 (20% off)
- LUXURY10 (10% off)
