# Sanity connection

Project `15ibs2d7`, dataset `production`. The site is a static export hosted on cPanel.

| Path | What it does | Credential |
| --- | --- | --- |
| `sanity/env.ts` | Project ID, dataset, API version, Studio base path | none (public IDs) |
| `lib/sanity.ts` + `lib/sanity-queries.ts` | Blog, homepage Insights and sitemap content, fetched at **build time** | `SANITY_API_READ_TOKEN` only if the dataset is private |
| `public/api/blogs.php` + `lib/blog.ts` | Blog list, articles and homepage Insights **refresh live** from Sanity on every visit | none, or `read_token` in `sanity-secrets.php` if the dataset is private |
| `lib/save-contact.ts` → `public/api/contact.php` | Contact forms save a `contactSubmission` document | Editor token stored **on the server only** |
| `app/studio/[[...tool]]` | Embedded Studio at `/studio` | your Sanity login |
| `lib/seed-*.ts` | One-off seed scripts | `SANITY_API_WRITE_TOKEN` in `.env.local` |

No token is ever bundled into the browser JavaScript.

## 1. Tokens (sanity.io/manage → project 15ibs2d7 → API → Tokens)

- **Delete the old token** that was hardcoded in `lib/sanity.ts`. It was committed to the public GitHub repo, so treat it as leaked.
- Create a **Editor** token named `website-contact-form` for the contact endpoint.
- If you run the seed scripts, create a separate Editor token and put it in `.env.local` as `SANITY_API_WRITE_TOKEN`.
- If the dataset is private, create a **Viewer** token and put it in `.env.local` as `SANITY_API_READ_TOKEN`. If the build prints "No published blog posts were returned", this is why.

## 2. Contact endpoint on cPanel

After `npm run build`, `out/api/contact.php` is uploaded with the site to `public_html/api/contact.php`.
Create this file **one level above** `public_html` (e.g. `/home/<cpanel-user>/sanity-secrets.php`):

```php
<?php return ['token' => 'sk...the website-contact-form token...'];
```

Test it: submit the contact form, then check **Contact Submissions** in the Studio.
If nothing arrives, check `public_html/api/error_log` (or cPanel → Errors).

## 3. CORS origins (sanity.io/manage → API → CORS origins)

Needed for the embedded Studio. Tick **Allow credentials** on each:

- `https://creatorstouchglobal.com`
- `https://www.creatorstouchglobal.com`
- `http://localhost:3000`

## 4. Studio deep links on cPanel

The export has one `/studio/index.html`. So that refreshing `/studio/structure/...` doesn't 404,
add this to `public_html/.htaccess` (above any catch-all rules):

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^studio/ /studio/index.html [L]
```

The hosted Studio is also available at https://creators-touch.sanity.studio (`npx sanity deploy`).
After this change it lives under `/studio` there too, and the root URL redirects to it.

## 5. Live blog (no rebuild needed)

Pages are still built with the posts that existed at build time (so Google sees real content),
then refresh themselves in the browser from `/api/blogs.php`, which asks Sanity on every request:

- **Edits** to an existing post appear as soon as it's published in the Studio.
- **New posts** appear on `/blog` and the homepage immediately and open at `/blog/view/?slug=<slug>`.
  The next `npm run build` + upload gives them their own `/blog/<slug>/` page (better for SEO).
- **Hiding** a post ("Show on website" off, then Publish) removes it from the live pages.
- If `blogs.php` can't reach Sanity, visitors simply see the built version.

A post only shows when **"Show on website" is ON and Publish has been clicked**.

`blogs.php` uses the uncached Sanity API for always-fresh content. If traffic grows,
set `SANITY_USE_CDN = true` at the top of the file (updates within seconds, cheaper quota).
Under `npm run dev` there's no PHP, so pages use the build-time data (dev already fetches fresh on every request).
