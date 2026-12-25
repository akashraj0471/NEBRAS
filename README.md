# Nebras Al Fajer website

Next.js (React) site. Every page is pre-rendered.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Where to edit
- `lib/site.ts`: phone, WhatsApp, email, address
- `lib/services.ts`: the ten services, from the company profile
- `lib/service-groups.ts`: the services menu, its groups and short descriptions
- `lib/service-content.ts`: search titles, summaries, warning signs and questions for each service
- `lib/faqs.ts`: questions about the company
- `lib/guides.ts`: guides. Add an entry and its page, sitemap and llms.txt entries appear by themselves
- `images/` and `lib/photos.ts`: photos

## Vercel
Import the project. Vercel detects Next.js and needs no settings. Search addresses use the project's
production domain; after connecting a custom domain, redeploy once so they switch over. To force a
specific address (for example with www), set `NEXT_PUBLIC_SITE_URL`.

When connecting nebrasalfajer.ae, change only the website records. Keep the MX and mail records, or
email will stop arriving.
