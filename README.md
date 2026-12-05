<img width="1086" height="1448" alt="image" src="https://github.com/user-attachments/assets/448a1365-0af8-4dfd-9962-9a0f15478fbb" />


# Label PJMittal

An editorial storefront concept for Label PJMittal, a contemporary couture and tailoring label. The experience presents seasonal collections, campaign imagery, a dress archive, and an interactive atelier configurator in a responsive React application.

> **Project status:** This repository currently contains a frontend prototype. Product and collection content is local sample data; the cart and saved items use the visitor's browser storage. Shopify products, inventory, customer accounts, payments, and checkout are **not connected yet**. See [Shopify Integration](#shopify-integration) for the planned connection process.

## GitHub About Description

Use this in the repository's GitHub **About** field:

> Editorial luxury fashion storefront for Label PJMittal, featuring couture collections, campaign lookbooks, a bespoke garment configurator, and a responsive React experience.

## Features

- Responsive editorial storefront with collection, lookbook, and dress-gallery sections.
- Product quick views, size selection, and a custom garment configurator.
- Shopping bag and saved-item interactions persisted in `localStorage` for the prototype.
- Scroll-led transitions and motion effects using GSAP and Lenis, with reduced-motion support.
- INR price formatting and locally defined sample product data.

## Tech Stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- GSAP, ScrollTrigger, and Lenis
- Lucide React icons

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run Locally

```bash
npm install --legacy-peer-deps
npm run dev
```

The compatibility flag is currently needed because the declared Vite and esbuild peer dependency ranges do not resolve together with a plain `npm install`.

To use a specific port, for example `3005`:

```bash
npm run dev -- --host 0.0.0.0 --port 3005
```

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Create the production site in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run the TypeScript compiler checks. |

## Build and Host on Hostinger

Create the production build:

```bash
npm run build
```

Upload the **contents** of the generated `dist/` directory to Hostinger's `public_html/` directory. Keep the generated `assets/` and `src/assets/` folders in their original relative locations; the Vite build configuration copies the site's image assets into `dist/` for production use.

## Shopify Integration

The Shopify integration is a planned next step, not an existing feature in this repository. The intended setup is a **headless Shopify storefront**: Shopify Admin manages catalog, variants, stock, and orders, while this React site uses Shopify's Storefront GraphQL API to display products and create carts. Checkout should be completed on Shopify's hosted checkout page.

### 1. Prepare Shopify

1. Create the Shopify store and add products, product images, prices, sizes, colors, and inventory in Shopify Admin.
2. Organize products into collections that match the storefront sections.
3. Create or configure a Shopify app with the required Storefront API access. Enable only the permissions needed to read products and collections and create/read/update carts.
4. Copy the store's `.myshopify.com` domain and its **public Storefront API access token**. Use a currently supported stable Storefront API version.

Shopify's admin screens and app setup flow can change. Follow the current Shopify documentation for creating a Storefront API token and selecting its access permissions.

### 2. Add Local Environment Settings

Create a `.env.local` file in the project root (do not commit real credentials):

```dotenv
VITE_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-public-storefront-token
VITE_SHOPIFY_API_VERSION=your-supported-api-version
```

Vite exposes variables prefixed with `VITE_` in browser code. A **public Storefront API token** is designed for storefront use, but never put a Shopify Admin API access token, app secret, or other private credential in a `VITE_` variable or frontend code. Private Admin API operations require a protected server-side service.

### 3. Add a Storefront API Client

Create a small client module (for example, `src/lib/shopify.ts`) that sends GraphQL requests to:

```text
https://<store-domain>/api/<api-version>/graphql.json
```

Send the public token in the `X-Shopify-Storefront-Access-Token` request header. A minimal request has this shape:

```ts
const response = await fetch(
   `https://${storeDomain}/api/${apiVersion}/graphql.json`,
   {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json',
         'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
      },
      body: JSON.stringify({ query, variables }),
   }
);

if (!response.ok) {
   throw new Error(`Shopify request failed: ${response.status}`);
}

const result = await response.json();
if (result.errors?.length) {
   throw new Error(result.errors.map((error: { message: string }) => error.message).join(', '));
}
```

The client should read its settings from `import.meta.env`, handle API errors, and request only the product fields the storefront needs. Avoid placing the API request in individual UI components; keep Shopify data access in a reusable module.

### 4. Replace Prototype Data and Cart

1. Replace the sample catalog in `src/data/kavraData.ts` with products and collections returned by Shopify. Map Shopify product variants to the site's size/color choices and use variant availability for sold-out states.
2. Update the storefront context in `src/context/StorefrontContext.tsx` to use Shopify cart mutations instead of storing an order cart only in `localStorage`.
3. Use Shopify cart operations to create a cart, add/update/remove variant lines, and read the cart totals.
4. Send the customer to the `checkoutUrl` returned by Shopify when they choose checkout. Do not treat the current prototype reservation confirmation as a real order or payment.
5. Test product availability, cart persistence, currency, shipping, taxes, and checkout with test products before launch.

The existing cart and account drawers are presentation and prototype interactions; connecting them to Shopify requires these data and checkout changes. Customer login, order history, payment setup, and fulfillment configuration are separate Shopify setup tasks.

### 5. Deploy the Connected Storefront

After Shopify integration, add the environment settings to the deployment provider, run a fresh production build, and deploy the resulting `dist/` output. If deploying to Hostinger, configure the same environment variables in the build environment before running the build; the browser application needs the public Storefront token at build time. Never upload `.env.local` to a public web directory or commit it to GitHub.

## Project Structure

```text
src/
   assets/images/       Storefront imagery
   components/          Page sections, header, drawers, and UI components
   context/             Storefront state for cart, saved items, and drawers
   data/                Local sample product and editorial content
   App.tsx              Application composition and global motion setup
   index.css            Global styles and design tokens
public/videos/         Public video assets
```

## Before Launch

- Connect Shopify catalog, variants, inventory, cart, and hosted checkout.
- Replace sample product copy and imagery with approved brand assets.
- Configure payment provider, shipping rates, taxes, refund and privacy policies in Shopify.
- Test the complete purchase flow on mobile and desktop.
- Add production domain, analytics, and search-engine metadata as required.
