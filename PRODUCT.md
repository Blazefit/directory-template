# Product: directory template

A static Eleventy template for niche local-business directories. Each site shares the code and supplies its own `site.config.json` and `listings.json`. The repo ships a mobile vet demo with 15 fictional listings. Sites built from it: dockrepairpros.com, seawallrepairpros.com, batremovalservice.com.

## Who uses it
- People looking for a local business to call.
- Business owners who want to correct, claim, add or feature a listing.
- The site operator, who edits config and listings, then builds and deploys.

## Main flows
- **Find:** search by city, ZIP, service or name, or browse state, city, profile. Then call or visit the website directly.
- **Claim or add:** find the business, open the claim form, or request a free standard listing.
- **Get featured:** preview a featured card, then ask a question. A payment link appears only if `featuredPaymentUrl` is set.
- **Launch a site:** edit config, replace listings, run `npm run build`, push to `main`.

## Non-negotiables
- **Honest listings:** every listing shows its source and last checked date. Never publish demo data as real. No reviews or ratings.
- **No false trust:** claimed, featured or licensed text never implies vetting or endorsement. A published license number is not proof of an active license.
- **Paid is labeled:** featured cards always say "Featured · Paid placement". Payment changes visibility only. Standard listings, claims and corrections are free.
- **Review first:** check the claimant's connection to the business before changing a listing, and check new listings before publishing.
- **Privacy:** no analytics, ad trackers or tracking cookies. Searches and preview images stay in the browser. Form details are used only to reply, verify and maintain the directory, and are never sold. If this changes, update `/privacy/` first.
- **Real contact email:** the build refuses a missing or placeholder address. Do not bypass it.
- **Jason's OK first:** live form submissions, payments, and pushes to `main` (they deploy).
- **Own identity:** each site uses its own name, domain, form sender, subjects and trade terms. No Blaze branding.
