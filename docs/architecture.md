# SSAB website architecture and implementation

SSAB's business website is a static Next.js App Router project for private-label appliance sourcing. It runs on Next.js 16 and React 19. The production build exports HTML, CSS, JavaScript and public assets to `out/` with trailing-slash URLs.

## Routes

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `app/page.jsx` | Sourcing proposition, core product categories and contact links |
| `/about/` | `app/about/page.jsx` | SSAB's role in coordinating brands and manufacturers |
| `/products/` | `app/products/page.jsx` | Refrigerators, washing machines, air conditioners and speakers, with a direct anchor for each category |
| `/how-we-work/` | `app/how-we-work/page.jsx` | Requirements, consolidated demand, production planning and after-sales readiness |
| `/contact/` | `app/contact/page.jsx` | Registered office and configured business enquiry links |

## Shared code and assets

- `app/layout.jsx` provides site metadata, persistent navigation, a skip link and the footer.
- `app/content.js` defines navigation, product categories and workflow steps. Product IDs are used in both the category links and the target product sections.
- `app/components.jsx` provides the page intro, product links and contact banner.
- `app/globals.css` defines the responsive layout, typography, colors and focus styles.
- `public/appliance-collection.webp` is an illustrative image for the home page. Client decks are local source material under the ignored `client-doc/` directory.

## Build and deployment

1. Use Node.js 20.9 or newer and install dependencies with `npm ci`.
2. Run `npm run dev` for local development or `npm run build` for the static export.
3. On Vercel, use the Next.js preset and set `SSAB_ENQUIRY_EMAIL` and `SSAB_ENQUIRY_PHONE` before building. The phone value needs an international country code. Redeploy after changing either value because the export reads them at build time.
4. Verify the five routes, the product anchors and the enquiry links before launch. The Contact page validates the format of each configured value before rendering its link. SSAB must approve the public values and confirm where enquiries are received.

The site uses static pages and direct `mailto:` and `tel:` links. It has no runtime server or database.
