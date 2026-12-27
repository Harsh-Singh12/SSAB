# SSAB website architecture and implementation

SSAB's business website is a static Next.js App Router project for private-label appliance sourcing. It runs on Next.js 16 and React 19. The production build exports HTML, CSS, JavaScript and public assets to `out/` with trailing-slash URLs.

## Routes

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `app/page.jsx` | Sourcing proposition, core product categories and contact links |
| `/about/` | `app/about/page.jsx` | SSAB's role in coordinating brands and manufacturers, and Mr. Vippan’s profile |
| `/products/` | `app/products/page.jsx` | Refrigerators, washing machines, air conditioners and speakers, with a direct anchor for each category |
| `/how-we-work/` | `app/how-we-work/page.jsx` | Requirements, consolidated demand, production planning and after-sales readiness |
| `/contact/` | `app/contact/page.jsx` | Registered office and two business contacts |

## Shared code and assets

- `app/layout.jsx` provides site metadata, persistent navigation, a skip link and the footer.
- `app/content.js` defines navigation, product categories and workflow steps. Product IDs are used in both the category links and the target product sections.
- `app/components.jsx` provides the page intro, product links and contact banner.
- `app/globals.css` defines the responsive layout, typography, colors and focus styles.
- `public/appliance-collection.webp` is an illustrative image for the home page. Client decks are local source material under the ignored `client-doc/` directory.

## Build and deployment

1. Use Node.js 20.9 or newer and install dependencies with `npm ci`.
2. Run `npm run dev` for local development or `npm run build` for the static export.
3. Use the Next.js preset on Vercel. Update the two public contacts in `app/enquiries.js` and rebuild when their details change.
4. Verify all five routes and product anchors. Check both email drafts for each product and the two phone links on Contact.

The site uses static pages and direct `mailto:` and `tel:` links. It has no runtime server or database.
