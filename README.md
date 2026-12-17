# Single product store template

A one-product store: a gallery, finishes and sizes that update the price and checkout link, features, specifications, reviews, FAQ and a buy bar that follows you down the page. Checkout happens on a hosted payment link, so the site is fully static. Built with Astro.

![Screenshot](./screenshot.png)

[![Deploy to Cloudzyro](https://cloudzyro.com/deploy-button.svg)](https://console.cloudzyro.com/new?repo=https://github.com/Cloudzyro/template-single-product)

## What's included

- Product gallery with four views (on its base, pouring, the dial, from above), drawn in SVG and recoloured live for the chosen finish
- Finish swatches and size options that update the price, the "Buy now" link and the sticky buy bar
- A checkout link per finish and size (Stripe, Paddle, Shopify, Lemon Squeezy or any URL), with a default fallback
- Sticky buy bar that appears once the main button scrolls out of view
- Features, a specifications table and what's in the box
- Reviews, clearly labeled as samples until you add your own
- FAQ with accessible expand and collapse
- SEO: title and description, Open Graph and Twitter cards, Product structured data (JSON-LD), `sitemap-index.xml`, `robots.txt`, favicon
- Responsive down to 360px, keyboard friendly, visible focus styles, respects reduced motion
- No tracking and no third-party scripts; fonts are self-hosted

## Run it locally

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static site in dist/
pnpm preview   # serve the build
```

Requires Node 22.23 or newer (`.nvmrc` pins 24).

## Make it yours

**Content.** Everything lives in [`src/data/product.ts`](./src/data/product.ts): store name and notes, product name and summary, finishes (with the three colours that shade the drawing), sizes and prices, gallery captions, features, specs, what's in the box, reviews and FAQ.

**Checkout.** Create a payment link for each variant with your provider and put it in `checkoutUrls` under `"<finish>-<size>"` (for example `"sage-1.2"`). Anything missing uses `defaultCheckoutUrl`. No card details touch this site.

**Reviews.** The three reviews are samples for the template and say so on the page. Replace them with real reviews, and remove `reviewsNote` once they are.

**Site address.** Set `SITE_URL` (or edit the fallback in `astro.config.mjs`) so the sitemap, `robots.txt` and social previews use your domain.

**Colours and fonts.** Tokens are at the top of [`src/styles/global.css`](./src/styles/global.css); `--display` is the amber used for temperatures and numbers. Fonts are Geist and Geist Mono from Fontsource; change the imports in `src/layouts/Base.astro`.

**Images.** The kettle is drawn in `src/components/Kettle.astro`. To use photos instead, put them in `public/` and replace the `<Kettle />` frames in `src/pages/index.astro` with `<img>` tags (with alt text), one per finish if you like. Replace `public/og.png` (1200x630) with your own social preview.

No environment variables are needed. There are no forms; questions go to `contactEmail`.

## Deploy

Click **Deploy to Cloudzyro** above, or push your own copy to GitHub and connect the repository in the Cloudzyro console. The build command is `pnpm build` and the output is the static `dist/` folder, so no server is needed.

## Stack

- [Astro](https://astro.build) 7, static output
- Hand-written CSS with custom properties
- [Fontsource](https://fontsource.org) self-hosted fonts
- `@astrojs/sitemap`

## License

MIT, see [LICENSE](./LICENSE).
