# SEO Strategy

## Goal
Rank on Google's first page for 50+ high-intent pet adoption keywords within 6 months, driving 20,000+ organic visitors/month.

## Context
Pet searchers use Google before social media—"golden retriever puppies near me," "adopt a cat online," "French bulldog breeders California" get 500k+ monthly searches combined. Most competitors have weak SEO (Craigslist relies on domain authority, Facebook isn't crawlable, small breeders have no SEO). PawMart can dominate by targeting long-tail keywords with location + breed combinations. Target users: 25-45 year olds researching their first pet purchase.

## Steps

### 1. Keyword Research & Targeting (Week 1)

**Primary Keywords (High competition, high volume)**
- "puppies for sale" (90k/month, KD: 72)
- "kittens for sale near me" (40k/month, KD: 68)
- "adopt a dog online" (20k/month, KD: 55)
- "buy a puppy online" (15k/month, KD: 60)

**Secondary Keywords (Medium competition, medium volume)**
- "[breed] puppies for sale" (e.g., "golden retriever puppies for sale" - 12k/month, KD: 58)
- "where to buy a [breed]" (e.g., "where to buy a french bulldog" - 5k/month, KD: 50)
- "[breed] breeders [state]" (e.g., "labrador breeders California" - 2k/month, KD: 45)

**Long-Tail Keywords (Low competition, lower volume but high intent)**
- "[breed] puppies [city]" (e.g., "corgi puppies Austin" - 500/month, KD: 30)
- "how much does a [breed] cost" (e.g., "how much does a Maine Coon cost" - 1k/month, KD: 25)
- "best place to buy [breed]" (e.g., "best place to buy a parrot" - 300/month, KD: 20)
- "[breed] for sale [state]" (e.g., "Siamese kittens for sale Texas" - 400/month, KD: 35)

**Tool:** Use Ahrefs or SEMrush to identify 100+ target keywords with KD <50 and search volume >100/month

### 2. On-Page SEO (Week 1-2)

**Technical SEO Setup**
- Install Next.js SEO plugin (next-seo)
- Generate sitemap.xml automatically with all pet listings
- Create robots.txt: Allow all pages, link to sitemap
- Add structured data (Schema.org JSON-LD) to every pet listing:
  - Product schema (name, price, image, seller)
  - LocalBusiness schema for sellers
  - BreadcrumbList schema for navigation
- Optimize Core Web Vitals: Target LCP <2.5s, FID <100ms, CLS <0.1
- Enable Vercel Speed Insights and fix performance issues

**Page-Level Optimization**
- **Homepage:** Title: "PawMart - Buy Puppies, Kittens & Pets from Verified Breeders" (58 chars)
  - Meta description: "Find your perfect pet at PawMart. Browse 1,000+ puppies, kittens, and small animals from verified breeders with health guarantees. Safe & trusted." (155 chars)
  - H1: "Find Your Perfect Pet from Verified Breeders"
  - H2s: "Featured Puppies for Sale," "Trusted Cat Breeders," "Why Choose PawMart"

- **Pet Listing Pages (e.g., /pets/golden-retriever-luna):**
  - Title: "[Name] - [Breed] [Type] for Sale in [Location] | PawMart"
  - Meta description: "[Name] is a [age] [breed] [type] available for adoption in [location]. Verified seller with health guarantee. View photos and contact breeder."
  - H1: "[Name] - [Breed] [Type] for Sale"
  - Use pet name, breed, location in first 100 words

- **Category Pages (create these!):**
  - /puppies-for-sale (target: "puppies for sale")
  - /kittens-for-sale (target: "kittens for sale")
  - /breed/golden-retriever (target: "golden retriever puppies for sale")
  - /location/california (target: "puppies for sale California")

**Internal Linking**
- Link homepage to all category pages in navigation
- Link pet listings to breed pages and location pages
- Add "Related Pets" section on each listing (3-5 similar pets)
- Create footer with links to top 20 breeds and top 10 states

### 3. Content Marketing (Ongoing, start Week 2)

**Blog Strategy: Publish 2 posts per week**
Target: Answer common questions with 1,500+ word guides optimized for long-tail keywords

**Month 1 Blog Posts:**
1. "How to Choose a Dog Breeder: 15 Questions to Ask" (Target: "how to choose a dog breeder" - 2k/month)
2. "Golden Retriever Puppies: Complete Buyer's Guide" (Target: "golden retriever puppy guide" - 1k/month)
3. "How Much Does a French Bulldog Cost in 2024?" (Target: "french bulldog price" - 8k/month)
4. "Cat Breeds for Apartments: Top 10 Small Space Felines" (Target: "best cats for apartments" - 5k/month)
5. "Adopt vs Buy: Making the Right Choice for Your Family" (Target: "adopt vs buy a dog" - 3k/month)
6. "Red Flags: How to Spot a Puppy Scam Online" (Target: "puppy scam warning signs" - 1.5k/month)
7. "German Shepherd Training: Complete Guide for New Owners" (Target: "german shepherd training guide" - 4k/month)
8. "Best Small Dog Breeds for Families with Kids" (Target: "best small dogs for kids" - 6k/month)

**Content Format:**
- 1,500-2,500 words per post
- Include 5+ images (pet photos, infographics)
- Use FAQ schema for "People Also Ask" boxes
- Add internal links to relevant pet listings (e.g., "View Golden Retrievers for sale")
- End with CTA: "Ready to find your perfect pet? Browse listings now →"

**Guest Posting (Month 3+):**
- Pitch pet blogs and lifestyle sites: The Spruce Pets, PetMD, DogTime, Rover blog
- Offer: "How to Safely Buy a Pet Online" guest post with link back to PawMart
- Target: 5 guest posts/month on sites with DR 50+

### 4. Local SEO (Month 2)

**Google Business Profile (Create for top cities)**
- If sellers have physical locations, claim Google Business listings
- Optimize with keywords: "Golden Retriever Breeder - San Francisco, CA"
- Add photos, respond to reviews, post updates weekly
- Target local pack rankings for "[breed] breeders near me"

**Location Pages (Create for top 50 US cities)**
- URL structure: /location/[city]-[state] (e.g., /location/austin-texas)
- Title: "Puppies & Kittens for Sale in [City], [State] | PawMart"
- Content: List all pets available in that location
- Add local info: "Find your perfect pet in [City]. Browse [X] puppies, kittens, and small animals from verified breeders."
- Include city-specific FAQs: "What are the pet laws in [City]?"

**Backlink Strategy (Month 3+)**
- Reach out to local news sites: "New pet marketplace launches in [City]"
- Partner with local shelters: Add them to PawMart, get backlink from shelter website
- Submit to local business directories: Yelp, Yellow Pages, Angi
- Sponsor local pet events: Get logo + link on event website

### 5. Programmatic SEO (Month 3-6)

**Auto-Generate Pages for Every Breed × Location Combo**
- Example: /golden-retriever/california, /siamese-cat/new-york, /french-bulldog/texas
- Title: "[Breed] [Type] for Sale in [Location] | PawMart"
- Content: "Browse [X] [breed] [type] listings in [location]. All sellers verified with health guarantees."
- Show all matching pets from database
- Add FAQs: "How much does a [breed] cost in [location]?"

**Target Calculations:**
- 100 popular breeds × 50 US states = 5,000 pages
- Each page targets 100-500 searches/month
- Total addressable traffic: 250k-2.5M monthly searches

**Implementation:**
- Use Next.js dynamic routes: /[breed]/[location]
- Fetch pet data from database at build time (Static Site Generation)
- Deploy on Vercel with ISR (Incremental Static Regeneration) every 24 hours

### 6. Link Building (Ongoing)

**High-Authority Targets (DR 60+)**
- Wikipedia: Add PawMart to "List of Online Marketplaces" page
- Reddit: Engage in r/dogs, r/cats, r/pets (helpful comments, not spam)
- Quora: Answer "Where can I buy a puppy online?" with PawMart link
- Medium: Publish thought leadership: "How We're Making Pet Adoption Safer"

**Niche Directories**
- Submit to pet directories: Pets.com, DogBreeds101, CatBreeds.com
- Submit to startup directories: Product Hunt, BetaList, Crunchbase
- Local directories: Chamber of Commerce, local pet associations

**Digital PR**
- Pitch stories to pet journalists: "New marketplace disrupts pet adoption industry"
- Create data-driven content: "We analyzed 10,000 pet listings—here's what we found"
- Offer expert quotes to journalists using HARO (Help a Reporter Out)

## Success Criteria
- Rank in top 10 for 50+ target keywords within 6 months
- 20,000+ organic visitors/month by month 6
- Domain Rating (DR) increases from 0 to 40+ within 12 months
- 100+ high-quality backlinks (DR 30+) by month 12
- Organic traffic accounts for 40%+ of total traffic
- 10% conversion rate from organic traffic to contact requests

## Tools Needed
- **Keyword Research:** Ahrefs or SEMrush ($99-199/month)
- **SEO Monitoring:** Google Search Console (free), Ahrefs Rank Tracker
- **Schema Markup:** Schema.org generator or next-seo plugin
- **Content Writing:** Hire freelance writers on Upwork ($0.10-0.20/word = $150-300/post)
- **Link Building:** Pitchbox or Hunter.io for outreach ($99/month)
- **Local SEO:** BrightLocal or Whitespark for citation building ($50/month)

## Budget (Year 1)
- SEO tools: $150/month × 12 = $1,800
- Content writing: 2 posts/week × $200/post × 52 weeks = $20,800
- Link building: $500/month × 12 = $6,000
- Local citations: $50/month × 12 = $600
- **Total Year 1 SEO Budget: $29,200**
