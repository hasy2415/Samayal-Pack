# SAMAYAL BOX

A mobile-first storefront for ready-to-cook ingredient kits. Customers receive measured ingredients and recipe instructions, then cook the meal at home. Orders are sent to the business through WhatsApp; there is no backend or online payment processing in this MVP.

## Run locally

1. Install Node.js (20.19+ recommended) and npm.
2. From the project directory, install dependencies:

   ```sh
   npm install
   ```

3. Start the development server:

   ```sh
   npm run dev
   ```

4. Create and check the production build:

   ```sh
   npm run build
   npm run preview
   ```

## Business configuration

Edit [`src/config/store.ts`](./src/config/store.ts) to configure:

- WhatsApp number in international digits only (example: `919876543210`, with no `+`, spaces, or punctuation).
- Business contact details and Instagram URL.
- Delivery charge, free-delivery threshold, locations and delivery slots.
- Whether Cash on Delivery is offered.
- First-order and weekend offer copy, plus a future cooking-demo YouTube URL.

The configured WhatsApp number is +91 99626 07941. The order request opens WhatsApp with a pre-filled message; the business must acknowledge it before it is considered confirmed. The current delivery area is Kovur and nearby selected locations; confirm availability by pincode before accepting an order.

## Products and pricing

Edit [`src/data/products.ts`](./src/data/products.ts) to change product names, categories, prices, portions, ingredients, photos, cooking details, storage notes and allergens. Add or remove a product from the `products` array. The current prices and quantities are editable MVP placeholders. Keep product photos and ingredient information accurate before accepting orders.

Photo URLs use Unsplash, Pexels and Wikimedia Commons. Replace them with approved, optimized brand photography when available. Wikimedia image credits and licenses are displayed in the site footer:

- “Rice-sambar-salad” by Essh2981 — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- “Spicy Pepper Chicken Curry” by Monali Mishra — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Instagram is currently configured to Instagram’s homepage because a business profile URL has not been supplied; update `instagramUrl` with the official profile before launch.

The supplied brand artwork is stored at `public/assets/samayal-box-logo.png` and used in the header and footer.

## Deploy to Cloudflare Pages with GitHub

1. Push this project to a GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git** and select the repository.
3. Use these build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Save and deploy. Cloudflare Pages serves the static Vite build; `public/_redirects` routes client-side pages back to the app entry point.
5. Add a custom domain in the Pages project settings if needed.

No secrets or environment variables are required for this frontend MVP. The WhatsApp number is public storefront configuration, not a secret.

## Important notes

- SAMAYAL BOX sells ingredient kits, not cooked or ready-to-eat meals.
- Refrigerate separately sealed raw meat immediately after delivery and cook promptly.
- Demo testimonial content is explicitly marked and must be replaced with verified stories or removed before launch.
- Delivery availability, payment, substitutions and each requested order are confirmed by the business over WhatsApp.
- Cart contents are stored locally in the customer’s browser. No order is saved to a server.
- Product-card add buttons confirm the addition; **Buy now** proceeds with the basket and does not add a product twice if it is already there.
