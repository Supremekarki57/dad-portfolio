# Suresh Karki · Civil Engineer Portfolio

Professional portfolio site in plain HTML and CSS, hosted on Netlify at
**https://suresh-karki.com.np**.

## Run locally

```
node serve.js
```

Then open http://localhost:8080.

## Deploy

```
node build.js
netlify deploy --prod --dir dist
```

The build fills in `https://suresh-karki.com.np` (set in `build.js`) for the
canonical link, social previews, structured data, `sitemap.xml` and `robots.txt`.

## Contact form

The contact form uses Netlify Forms. Submissions appear in Netlify under
**Forms**, and can be emailed to you via **Forms → Form notifications**.

## Domain (suresh-karki.com.np)

DNS is on Cloudflare (free plan) with two records, both **DNS only** (grey cloud):

| Type  | Name | Target                    |
|-------|------|---------------------------|
| CNAME | `@`  | `<netlify-site>.netlify.app` |
| CNAME | `www`| `<netlify-site>.netlify.app` |

At register.com.np the domain's nameservers are the two Cloudflare assigns to it.
