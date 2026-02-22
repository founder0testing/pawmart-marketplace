# PawMart 🐾

**The trusted marketplace for finding and adopting pets from verified breeders and shelters.**

PawMart connects pet seekers with reputable breeders and animal shelters, making it easy to find your perfect companion. Every seller is verified, and every pet comes with health guarantees.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the marketplace.

## 🏗️ Architecture

```
pawmart/
├── app/                    # Next.js 14 App Router
│   ├── page.tsx           # Homepage with hero and featured pets
│   ├── pets/[id]/         # Individual pet detail pages
│   ├── layout.tsx         # Root layout with metadata
│   └── globals.css        # Global styles with Tailwind
├── components/            # Reusable React components
│   └── PetCard.tsx       # Pet listing card component
├── lib/                   # Business logic and data
│   └── pets.ts           # Pet data model and mock database
└── public/               # Static assets

```

## 🛠️ Tech Stack

**Framework:** Next.js 14 with App Router
- Modern React framework with file-based routing
- Server-side rendering for SEO
- Optimized for performance and developer experience

**Styling:** Tailwind CSS
- Utility-first CSS for rapid UI development
- Responsive design out of the box
- Easy customization and theming

**Language:** TypeScript
- Type safety catches bugs early
- Better IDE support and autocomplete
- Self-documenting code

**Icons:** Lucide React
- Beautiful, consistent icon set
- Tree-shakeable and optimized
- Open source and actively maintained

## 🎯 Current Features

- **Browse Listings:** View all available pets with photos, prices, and seller info
- **Pet Details:** Comprehensive pet profiles with health info and characteristics
- **Verified Sellers:** Trust badges and ratings for all breeders/shelters
- **Search & Filter:** Find pets by type, breed, location
- **Responsive Design:** Works beautifully on mobile, tablet, and desktop

## 🗺️ Roadmap

The `/plans` directory contains detailed strategic plans for:
- Social media launch strategy
- Landing page optimization
- Monetization and revenue model
- Trust & safety features
- SEO and growth tactics

## 📝 Next Steps

1. Set up a real database (PostgreSQL/Supabase)
2. Implement user authentication (Clerk/NextAuth)
3. Add payment processing (Stripe)
4. Build seller dashboard for listing management
5. Deploy to production (Vercel)

## 🤝 Contributing

This is a bootstrapped startup project. For questions or collaboration, please reach out.

## 📄 License

All rights reserved.
