# Bug Fix Verification Guide

This document describes how to verify the fixes for the four bugs found during live verification.

## Prerequisites
```bash
npm install
npm run build
```

## Bug 1: Listing Page Body Data

### Issue
Listing pages were rendering the wrong business data (all showed Happy Paws Mobile Vet).

### Verification Steps
1. Build the site: `npm run build`
2. Check generated listing pages in `_site/listing/*/index.html`
3. Verify each page shows its own data:

```bash
# Check Coastal Veterinary Services (should show Naples data)
grep -A 2 "<h1>" _site/listing/coastal-veterinary-services-naples/index.html
# Expected: <h1>Coastal Veterinary Services</h1>

grep "Naples" _site/listing/coastal-veterinary-services-naples/index.html | head -5
# Should find multiple references to Naples

# Check Happy Paws Mobile Vet (should show Miami data)
grep -A 2 "<h1>" _site/listing/happy-paws-mobile-vet-miami/index.html
# Expected: <h1>Happy Paws Mobile Vet</h1>

grep "Miami" _site/listing/happy-paws-mobile-vet-miami/index.html | head -5
# Should find multiple references to Miami
```

### What to Look For
- ✅ Each listing page h1 matches the business name
- ✅ Breadcrumb shows correct city name
- ✅ Address shows correct city and state
- ✅ JSON-LD schema contains correct business data

---

## Bug 2: Sitemap & Canonical Domain

### Issue
Sitemap used `https://yourdomain.com` instead of `https://blazefit.github.io`.

### Verification Steps
```bash
# Check sitemap domain
head -10 _site/sitemap.xml
# Should contain: https://blazefit.github.io/directory-template/

# Check robots.txt
cat _site/robots.txt
# Should reference: https://blazefit.github.io/directory-template/sitemap.xml

# Check canonical tags in listing pages
grep "canonical" _site/listing/coastal-veterinary-services-naples/index.html
# Should contain: https://blazefit.github.io/directory-template/listing/...
```

### What to Look For
- ✅ All sitemap URLs use `https://blazefit.github.io`
- ✅ robots.txt references correct sitemap URL
- ✅ Canonical tags use correct domain
- ✅ JSON-LD schemas use correct domain

---

## Bug 3: Featured Badge Logic

### Issue
Need to verify only featured listings show the badge and sort first.

### Verification Steps
```bash
# Check featured listings in FL state page
grep -B 1 "featured-badge" _site/fl/index.html
# Should show: Happy Paws Mobile Vet, Coastal Veterinary Services, Jacksonville Mobile Vet

# Check non-featured listing
grep "featured-badge" _site/listing/florida-mobile-animal-clinic-tampa/index.html
# Should return empty (no badge)

# Check featured listing
grep "featured-badge" _site/listing/coastal-veterinary-services-naples/index.html
# Should find: <span class="featured-badge">Featured</span>
```

### What to Look For
- ✅ Featured listings (featured: true) show badge
- ✅ Non-featured listings (featured: false) don't show badge
- ✅ On state/city pages, featured listings appear before non-featured

---

## Bug 4: Form Submit Behavior

### Issue
Form `_next` redirect needs to include base path for FormSubmit.

### Verification Steps
```bash
# Check get-featured form
grep "_next" _site/get-featured/index.html
# Should contain: https://blazefit.github.io/directory-template/thank-you/?type=featured

# Check claim form in listing pages
grep "_next" _site/listing/coastal-veterinary-services-naples/index.html
# Should contain: https://blazefit.github.io/directory-template/thank-you/?type=claim&listing=...
```

### What to Look For
- ✅ `_next` URLs include base path `/directory-template/`
- ✅ `_next` URLs are absolute (include full domain)
- ✅ FormSubmit action URLs are correct

---

## Full Site Testing

For comprehensive testing with screenshots:

```bash
# Start local server (in one terminal)
npx http-server _site -p 8080

# Run test suite (in another terminal)
node test-site.js
```

This will:
- Test all major pages (home, state, city, listings)
- Verify navigation links work
- Capture screenshots in `test-screenshots/`
- Verify featured badges and sorting

---

## Production Verification

After deployment to https://blazefit.github.io/directory-template/:

1. **Visit a listing page**: https://blazefit.github.io/directory-template/listing/coastal-veterinary-services-naples/
   - ✅ H1 should say "Coastal Veterinary Services"
   - ✅ Breadcrumb should show "Home / FL / Naples / Coastal Veterinary Services"
   - ✅ Address should show Naples address
   - ✅ Featured badge should be visible

2. **Check sitemap**: https://blazefit.github.io/directory-template/sitemap.xml
   - ✅ All URLs should use `https://blazefit.github.io`

3. **Check state page**: https://blazefit.github.io/directory-template/fl/
   - ✅ Featured listings should appear first
   - ✅ Featured badges should be visible on featured listings only

4. **Test form submission**: https://blazefit.github.io/directory-template/get-featured/
   - ✅ Fill out form and submit
   - ✅ Should redirect to thank-you page (FormSubmit may intercept)
