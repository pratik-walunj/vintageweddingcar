# Vintage Wedding Car

Website for vintageweddingcar.in. Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form and Zod.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in your details
npm run dev                  # http://localhost:3000
```

Before deploying: `npx tsc --noEmit && npm run lint && npm run build`, then `npm start`.

## Before going live

1. **Contact details.** Set the `NEXT_PUBLIC_*` values from `.env.example` and rebuild. Anything left empty is hidden. Without a WhatsApp number, the floating button is hidden and other WhatsApp buttons link to the contact form.
2. **Enquiry delivery.** Enquiries are emailed by Web3Forms to the address its access key was created with. To change the key, edit `src/lib/site.ts` or set `NEXT_PUBLIC_WEB3FORMS_KEY`, then rebuild.
3. **Photographs.** All pictures are licensed stock. Replace them with your own cars when you can (see below).
4. **Reviews.** Samples in `src/data/content.ts` appear in development only. Add real ones with permission and set `placeholder: false`.
5. **Legal pages.** Have the privacy policy and terms reviewed for your business.

## Where to edit

| What | File |
|---|---|
| Car categories and your actual vehicles | `src/data/cars.ts` (`vehicles` arrays) |
| Service pages and homepage services | `src/data/services.ts` |
| FAQs | `src/data/faqs.ts` |
| Features and reviews | `src/data/content.ts` |
| Gallery order and categories | `src/data/gallery.ts` |
| Photos and alt text | `src/assets/photos`, `src/data/photos.ts` |
| City pages (only places you serve) | `src/data/locations.ts` |
| Colours, fonts and type sizes | `src/app/globals.css` (`@theme`) |

To swap a photo, replace the file in `src/assets/photos` and keep its name, then update its alt text. Photo sources are in `docs/PHOTO-CREDITS.md`. Social sharing images are in `public/og` (1200 × 630).

## Enquiry form

The form is validated in the browser with Zod (`src/lib/enquiry.ts`), then sent straight to Web3Forms. The success message appears only after Web3Forms confirms it. The access key is public by design. In the Web3Forms dashboard you can limit it to your own domain and turn on extra spam protection.
