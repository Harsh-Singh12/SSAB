# SSAB Appliances website

Install dependencies with `npm ci`, then run `npm run dev` for the local preview.
Run `npm run build` to export the five public pages to `out/`.

Use the Next.js preset for Vercel. Set `SSAB_ENQUIRY_EMAIL` and `SSAB_ENQUIRY_PHONE` at build time once the company confirms the public enquiry details. Enter the phone with its international country code. The Contact page displays only the configured, valid links.

The source decks in `client-doc/` are local reference material.
