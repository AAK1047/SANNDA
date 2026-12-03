# Sannda Studio website

The studio's one-page website, built with Next.js and Tailwind CSS.

## Edit the content
Most text lives in **`lib/site.ts`**:

| What | Where in `lib/site.ts` |
| --- | --- |
| WhatsApp number | `site.contact.whatsapp`. Use digits only with the country code, e.g. `"919876543210"`. Until it is set, the WhatsApp buttons open email instead. |
| Email, Instagram, domain | `site.contact.email`, `site.contact.instagram`, `site.url` |
| Services and bullet points | `services` |
| The six founders (S-A-N-N-D-A) | `team`: set `name`, `role` and, optionally, `photo` |
| Portfolio cards | `work` |

**Team photos:** put the image files in `public/team/` (for example `public/team/sahal.jpg`) and set `photo: "/team/sahal.jpg"` on that person's entry. Square photos look best.

The section layouts are in `components/`. The colors and animations are in `app/globals.css`.

## Run it locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Build and deploy
```bash
npm run build   # writes a static site to /out
```
- **Vercel** (easiest): push the project to GitHub, then import the repository on vercel.com.
- **Netlify or Cloudflare Pages**: set the build command to `npm run build` and the publish directory to `out`.
- **Any web host or cPanel**: upload the contents of `out/`.

After deploying, set `site.url` in `lib/site.ts` to the real domain, so that link previews, the sitemap and SEO use the correct address.
