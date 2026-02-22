# Trust & Safety Strategy

## Goal
Build PawMart into the most trusted pet marketplace by preventing scams, verifying sellers, and protecting buyers from fraud.

## Context
The online pet market is rife with scams: fake listings, puppy mills, sick animals sold as healthy, wire fraud. PawMart's primary differentiation is TRUST. Buyers will pay a premium and choose us over Craigslist/Facebook only if they feel safe. We need robust verification, clear policies, and rapid response to fraud reports. Target: <1% fraud rate (vs 15-20% on unmoderated platforms).

## Steps

### 1. Seller Verification System (Implementation Week 1)

**Tier 1: Basic Verification (Required for all sellers)**
- Collect government-issued ID (driver's license or passport)
- Verify phone number with SMS code
- Check email domain is not a disposable service (no tempmail.com, etc.)
- Require business documentation: breeder license, shelter 501(c)(3), or business registration
- Run background check using Checkr API ($30/seller, pass cost to seller)
- Video call verification: 15-minute call to confirm identity and see facility
- Store verification status in database: `verified`, `pending`, `rejected`

**Tier 2: Premium Verification (Optional, gets "Gold Badge")**
- Site visit to breeder facility (in-person or virtual tour)
- Veterinary reference check: Call seller's vet to confirm relationship
- Customer reference check: Contact 3 previous buyers
- AKC/CFA registration verification for purebred breeders
- Insurance verification: Require $1M liability insurance
- Display "Premium Verified" badge on all listings

**Tier 3: Shelter Partnership (Free verification for nonprofits)**
- Verify 501(c)(3) status with IRS database
- Partner with Petfinder/Adopt-a-Pet to cross-list shelter animals
- Waive all fees for verified shelters
- Feature shelter pets prominently on homepage

### 2. Listing Moderation (Pre-Launch Setup)

**Automated Checks (Run on every new listing)**
- Image reverse search using Google Vision API: Flag stock photos or stolen images
- Price anomaly detection: Flag puppies listed <$200 or >$5,000 (likely scam or price error)
- Banned words filter: "wire transfer," "Western Union," "ship the pet," "deposit Bitcoin"
- Duplicate listing detection: Check if same photo appears in multiple listings
- Health claim validation: Flag listings promising "never gets sick" or "100% healthy forever"
- Prohibited breeds: Auto-reject illegal breeds in certain states (e.g., pit bulls in Denver)

**Manual Review Queue (All flagged listings go here)**
- Hire 2 moderators to review flagged listings within 4 hours
- Checklist: Photo quality, price reasonableness, description red flags, seller history
- Contact seller for clarification if suspicious
- Approve, request changes, or reject with explanation
- Log all moderation decisions for audit trail

### 3. Buyer Protection Policies (Legal pages to create)

**Money-Back Guarantee**
- If pet arrives sick and vet confirms pre-existing condition, full refund
- Buyer must get vet exam within 72 hours of pickup (provide receipt)
- PawMart holds funds in escrow for 7 days post-transaction
- Seller gets paid only after buyer confirms pet is healthy

**Fraud Protection Promise**
- If seller is proven to be fraudulent, PawMart refunds buyer 100%
- Report fraud: trust@pawmart.com with 24-hour response time
- Work with law enforcement to prosecute fraudulent sellers
- Banned sellers added to permanent blacklist (shared with other marketplaces)

**Prohibited Practices Policy**
- No shipping pets sight-unseen
- No wire transfers or cryptocurrency payments
- No sales of sick, injured, or underage animals (<8 weeks for puppies/kittens)
- No puppy mills: Sellers may not breed more than 3 litters per year
- Violation = immediate ban + listing removal

### 4. Community Reporting System (Build in Week 2)

**Report a Listing Feature**
- Add "🚩 Report" button to every pet listing
- Report categories: Scam/Fraud, Sick Animal, Fake Photos, Aggressive Seller, Prohibited Breed
- Collect evidence: Allow photo uploads, screenshot messages, vet records
- Auto-flag seller if they receive 3+ reports in 30 days
- Send confirmation email: "We received your report and will investigate within 24 hours"

**Seller Reputation System**
- Star ratings (1-5) from buyers after transaction
- Written reviews: Require minimum 50 characters, no profanity
- Response mechanism: Sellers can reply to reviews (builds trust)
- Badge system: "5-Star Seller" (20+ reviews, 4.8+ avg), "New Seller" (<5 reviews)
- Hide sellers with <3.5-star average from search results

### 5. Payment Security (Integrate Stripe with escrow)

**Escrow Flow**
- Buyer pays PawMart via Stripe (credit card or bank transfer)
- Funds held for 7 days after pickup/delivery
- Buyer confirms: "Pet is healthy and as described" → Release funds to seller
- Buyer disputes: Freeze funds, request vet exam, mediate dispute
- Use Stripe Connect for seller payouts (PawMart takes 10% commission)

**Banned Payment Methods**
- No cash transactions (untraceable)
- No wire transfers (irreversible, common in scams)
- No cryptocurrency (anonymous, no chargeback protection)
- Only allow: Stripe credit card, ACH bank transfer, PayPal (with buyer protection)

### 6. Education & Transparency (Content to publish)

**Buyer Education Hub (Blog posts + videos)**
- "10 Red Flags of a Pet Scam"
- "Questions to Ask Before Buying a Puppy"
- "How to Spot a Puppy Mill"
- "What to Expect at Your First Breeder Visit"
- "Understanding Health Guarantees"

**Transparency Reports (Publish quarterly)**
- Number of sellers verified vs rejected
- Fraud reports received and resolved
- Average response time to safety issues
- Percentage of transactions completed successfully
- Top scam tactics we prevented

**Trust Page (Create immediately)**
- Explain verification process in detail
- Show real examples: "Meet our verified breeders"
- Display trust badges: "BBB Accredited," "SSL Secured," "Background Checked"
- Testimonials from happy buyers: "I felt safe the whole time"

## Success Criteria
- <1% of transactions result in fraud reports
- 95%+ seller verification completion rate
- Average moderation response time <4 hours
- 4.5+ star average rating from buyers
- Zero data breaches or security incidents
- Featured in press as "the safest pet marketplace"

## Tools Needed
- **Identity Verification:** Checkr (background checks), Persona or Veriff (ID verification)
- **Image Analysis:** Google Vision API or Cloudinary AI for reverse image search
- **Payment Escrow:** Stripe Connect with 7-day hold
- **Moderation:** Zendesk or Intercom for support ticket queue
- **Analytics:** Mixpanel to track fraud report rates and verification funnel
- **Legal:** Template contracts from Rocket Lawyer for seller agreements

## Budget
- Checkr background checks: $30/seller (pass cost to seller)
- Persona ID verification: $1/verification
- Google Vision API: $1.50/1,000 images
- Legal consultation: $2,000 (one-time for policies)
- Moderator salaries: $40,000/year × 2 = $80,000/year
- **Year 1 Total: ~$85,000**
