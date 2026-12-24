# Design: directory template

The look in `src/css/style.css` is the standard for every site built from this template. Change a site through `colors` and `copy` in `site.config.json`, plus its own mark, cover photo and service art.

## Principle
Build from proven library components (shadcn/ui, BE UI, Rare UI, or their plain HTML ports). Re-skin every default token to this project's style. Never ship the generic AI look.

Banned by default: more than one accent color, grids of identical cards, a hero with two side-by-side buttons, purple-to-blue gradients, emoji as icons, "New" sparkle pills.

## Current look
- **Type:** DM Sans, self-hosted, 400 and 700 only. Tight, bold headings. Body 1rem at 1.6 line height.
- **Color:** dark ink headings on white, pale tint bands, thin `--edge` borders. CSS defaults are navy ink `#092f42` and teal `#006e67`. The demo overrides them with blue `#2563eb`.
- **One accent:** `--action` covers links, icons and call buttons. `--highlight` (gold `#ffca53` by default) is a signal color for the main button and heading underline, not a second theme color.
- **Paid placement:** gold border, pale gold wash and a text label. Never use this style for unpaid content.
- **Shape:** 1rem panels, 1.125rem cards, .625rem buttons. Soft shadows. 74rem maximum width.
- **Hero:** photo under a dark overlay, short headline, one search box with one button.
- **Texture and icons:** faint contour lines behind page intros. Line icons from `src/_includes/icons.njk`, 1.8 stroke.
- **Cards:** initials or logo, name, location, service tags, then a full-width call button above profile and website.
- **Mobile:** bottom action bar that hides when its matching control is visible. Main controls are at least 2.75rem tall.
- **Access:** 3px focus ring, skip link, labeled fields, reduced motion and forced colors support. Keep all of it.

## Copy
- Use the site's own name and trade terms. No Blaze branding, and no words from another trade.
- Plain and short. Buttons say what happens: "Call (305) 555-0101", "Claim this listing", "Send my question".
- State facts from the data. No invented counts, ratings, urgency or guarantees.
- No em dashes, and no en dashes used as dashes. Use a comma, colon, parentheses or two sentences.

## Known gaps (do not copy)
- Hardcoded trade text: "Marine contractor", "For contractors", "homeowners", waterfront image text.
- Hardcoded "$99/yr" on payment buttons, separate from `featuredPrice`, with an en dash. Form email subjects add an em dash.
