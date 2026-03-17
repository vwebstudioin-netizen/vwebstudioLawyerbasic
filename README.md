# Lawyer Basic Template

A clean, professional single-page website for solo lawyers, advocates, and small law firms. Built with Next.js 14, Tailwind CSS, and Firebase.

## Features

- **Single-page layout** with smooth scroll navigation
- **Practice Areas** — 6 default areas (Criminal, Property, Family, Corporate, Civil, Tax)
- **Attorney Profiles** — Photo, qualifications, bar council number, specializations
- **Stats Section** — Years, cases handled, success rate, happy clients
- **Testimonials** — Client reviews carousel
- **Contact Section** — Phone, email, address, Google Maps, WhatsApp
- **Admin Panel** — Manage practice areas, testimonials, and firm settings
- **WhatsApp Float Button** — Quick contact
- **Responsive** — Mobile-first design
- **SEO Ready** — Metadata, Open Graph tags

## Tech Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Firebase (Firestore + Auth + Storage)
- Framer Motion (scroll animations)
- Sonner (toast notifications)

## Quick Start

```bash
npm install
npm run dev
```

## Deployment

1. Create a Firebase project and enable Firestore + Auth
2. Add Firebase config to `.env.local`
3. Create an admin user in Firebase Console (Authentication → Add User)
4. Deploy to Vercel and add environment variables
5. Visit `/admin/seed` to populate sample data
6. Visit `/admin` to manage content

## Color Scheme

- Primary: `#0F2B46` (deep navy)
- Accent: `#C5A55A` (gold)
- Fonts: Playfair Display (headings) + Inter (body)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage (single-page)
│   ├── layout.tsx            # Root layout
│   ├── admin/
│   │   ├── page.tsx          # Dashboard
│   │   ├── login/            # Admin login
│   │   ├── practice-areas/   # Manage practice areas
│   │   ├── testimonials/     # Manage testimonials
│   │   ├── settings/         # Firm settings
│   │   └── seed/             # Database seeding
│   └── api/seed/             # Seed API route
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── WhatsAppButton.tsx
├── lib/
│   ├── firebase.ts
│   └── firestore.ts
└── types/
    └── index.ts
```
