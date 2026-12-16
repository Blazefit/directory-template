# Local Business Directory Template

A reusable static site template for creating US niche local-business directory websites (mobile vets, mobile notaries, etc.). One template, many sites: each site uses the same code with a config file and listings data file.

## Features

- **Static Site Generator**: Built with Eleventy for fast, simple static pages
- **Config-Driven**: One `site.config.json` file per site for easy customization
- **Data-Driven**: All listings in one `listings.json` file
- **Multiple Page Types**: Home, state pages, city pages, listing detail, about, 404
- **Client-Side Search**: Fast search over a generated JSON index
- **SEO Optimized**: JSON-LD structured data, sitemap.xml, robots.txt, meta tags
- **Forms**: Claim, Get Featured and new-listing forms using Web3Forms (no backend needed)
- **Featured Listings**: Sort first with visible badges
- **Responsive Design**: Mobile-first, accessible, clean design
- **GitHub Pages Ready**: Automated deployment via GitHub Actions

## Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Build the site

```bash
npm run build
```

Output will be in `_site/` directory.

### Serve locally

```bash
npm run serve
```

Visit `http://localhost:8080` to view the site.

## Creating a New Niche Site

1. **Fork or copy this repository**

2. **Edit `site.config.json`**:
   ```json
   {
     "siteName": "Your Directory Name",
     "serviceName": "mobile notary",
     "servicePlural": "mobile notaries",
     "domain": "https://yourdomain.com",
     "basePath": "",
     "description": "Find trusted mobile notaries in your area...",
     "contactEmail": "contact@yourdomain.com",
     "forms": { "provider": "web3forms", "endpoint": "https://api.web3forms.com/submit", "accessKey": "your-public-key", "fromName": "example.com", "subjects": { "featured": "example.com: new featured request", "claim": "example.com: listing claim", "listing": "example.com: new listing request" } },
     "colors": {
       "primary": "#2563eb",
       "primaryDark": "#1e40af",
       "secondary": "#059669"
     },
     "isDemo": false
   }
   ```

The build stops if `contactEmail` is empty, contains `PLACEHOLDER`, or is an `@example.com` address while `isDemo` is false. The demo site keeps `contact@example.com` with `isDemo` set to true.

3. **Replace `listings.json` with your data** (see format below)

4. **Build and deploy**:
   ```bash
   npm run build
   git add .
   git commit -m "Configure new directory site"
   git push origin main
   ```

## Listings Data Format

The `listings.json` file should be a JSON array with the following fields:

```json
[
  {
    "id": "unique-slug-identifier",
    "name": "Business Name",
    "services": "Service 1, Service 2, Service 3",
    "address": "123 Main Street",
    "city": "City Name",
    "state": "ST",
    "zip": "12345",
    "phone": "(555) 123-4567",
    "website": "https://example.com",
    "lat": 40.7128,
    "lng": -74.0060,
    "description": "Full business description...",
    "featured": false,
    "claimed": false,
    "source": "where data came from",
    "source_url": "https://source.com/listing",
    "last_verified": "2024-12-01"
  }
]
```

### Required Fields

- `id` - Unique identifier (used in URLs, lowercase, no spaces)
- `name` - Business name
- `services` - Comma-separated services
- `address` - Street address
- `city` - City name
- `state` - Two-letter state code
- `zip` - 5-digit ZIP code
- `description` - Business description
- `featured` - Boolean (true for featured listings)
- `claimed` - Boolean (true if business owner has claimed)
- `source` - Where the listing data came from (required for attribution)
- `last_verified` - Date when listing was last verified (YYYY-MM-DD)

### Optional Fields

- `phone` - Phone number
- `website` - Business website URL
- `lat` / `lng` - Coordinates for mapping (future feature)
- `source_url` - URL where listing data was sourced

## Configuration Options

### Base Path Support

For GitHub Pages deployment under a subdirectory (e.g., `https://username.github.io/directory/`):

```json
{
  "basePath": "/directory"
}
```

For custom domain root:

```json
{
  "basePath": ""
}
```

### Form Submission

Forms post to Web3Forms (`forms` in `site.config.json`): public access key, from-name, subject and a `botcheck` honeypot. The redirect is `domain` + `basePath` + `/thank-you/?type=featured|claim|listing`. This demo uses `https://blazefit.github.io/directory-template/`.

## Deployment

### GitHub Pages (Automated)

1. Push to `main` branch
2. GitHub Actions automatically builds and deploys
3. Enable Pages in repository settings:
   - Go to Settings → Pages
   - Source: GitHub Actions
   - Your site will be live at `https://username.github.io/repository-name/`

### Manual Deployment

```bash
npm run build
# Upload contents of _site/ to your web host
```

## Project Structure

```
├── .github/workflows/    # GitHub Actions
├── src/
│   ├── _data/           # Global data files
│   ├── _includes/       # Reusable components
│   ├── _layouts/        # Page layouts
│   ├── css/             # Stylesheets
│   ├── js/              # Client-side JavaScript
│   ├── pages/           # Static pages (about, 404, etc.)
│   └── index.njk        # Home page
├── _site/               # Generated output (git-ignored)
├── site.config.json     # Site configuration
├── listings.json        # Business listings data
├── build.js             # Build script
├── .eleventy.js         # Eleventy configuration
└── package.json         # Dependencies
```

## Development

### File Generation

The build script (`build.js`) automatically generates:

- State pages for each state in listings
- City pages for each city in listings
- Individual listing detail pages
- Search index JSON
- Sitemap.xml
- Robots.txt

### Adding New Pages

Create `.md` or `.njk` files in `src/pages/`:

```markdown
---
layout: base.njk
title: Page Title
description: Page description
permalink: /page-url/index.html
---

Content here...
```

### Customizing Styles

Edit `src/css/style.css` or add CSS custom properties in `:root` to match your brand colors.

## SEO Features

- JSON-LD structured data (LocalBusiness, BreadcrumbList, ItemList, WebSite)
- Unique meta titles and descriptions per page
- Canonical URLs
- Automatically generated sitemap.xml
- Robots.txt
- Semantic HTML with proper heading hierarchy
- Accessible forms and navigation

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile-first responsive design
- No JavaScript required for basic functionality
- Progressive enhancement for search feature

## License

MIT

## Demo

This repository includes demo data with 15 fictional listings across 3 states (FL, TX, CA) to demonstrate all features.

**Note**: Demo data is clearly marked with `"source": "demo data"` and `"isDemo": true` in config.

## Support

For issues or questions, open an issue on GitHub or email the contact address in your site config.
