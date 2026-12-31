# Samar Instruments React app

Standalone React + TypeScript + Vite implementation of the Samar Figma designs. The existing PHP site in the parent folder is untouched.

## Run

```sh
cd react-app
npm install
npm run dev
```

Open the local URL printed by Vite. `npm run build` type-checks and creates `dist/`; `npm run preview` previews that build. `npm test` runs Playwright checks with installed Google Chrome.

## Routes

- `/` — home (`/home` redirects here)
- `/microscopy` — microscopy partners
- `/thin-film-coating` — coating and characterisation solutions
- `/about` — company background, expertise and support approach
- `/contact` — contact details and enquiry panel

## Components and content

`SiteLayout` owns the shared header and route navigation. Each route uses `Hero`, `CardGrid` and the appropriate support section. `SolutionsPage` shares the product-page layout.

`ProductCard` implements Figma component **20:35**. Its `microscopy` and `coating` variants share markup while preserving each design’s typography and colours. `DivisionCard` handles the larger homepage cards. Both use `CardLink` for a single full-card link.

Edit **`src/data/products.ts`** to update product content and destinations. Every product has an intentionally unset `destination`. Add your supplied path or URL, for example:

```ts
destination: '/your-product-path',
// or an external URL supplied by you
destination: 'https://your-partner.example/product',
```

Internal paths use React Router (add a matching route in `src/App.tsx` when providing a new in-app page); external URLs use standard links. Unset destinations render static cards, with no fake links, keyboard stops or enquiry dialogs. Homepage destinations are in `src/data/divisions.ts`.

The About and Contact pages use information from the existing PHP site. Email and phone links open the user’s configured applications.

The contact page has a native enquiry form on the left and contact details on the right. It collects first/last name, email, optional phone and a free-text systems-of-interest field. Submission opens a prefilled email draft; it does not claim to send a message or store submissions. A Google Form URL and field mappings are still needed to connect these fields to Google Forms.

## Design assets

All product images, decorative textures and both logo layers are downloaded from the provided Figma file into `public/images`. Original bytes are preserved, including the original resolution and any white backgrounds. Assets returned with misleading `.png` extensions have been named `.jpg` where the actual source is JPEG. Inter is bundled locally through `@fontsource/inter`; the app has no temporary Figma URLs or remote font dependencies.

Design references: homepage `10:11`, microscopy `20:4`, shared card `20:35`, rightmost coating page `50:56`. The two home textures use `object-fit: cover`; all product photos use `object-fit: contain`.

## Deployment

Deploy the contents of `dist/` as a standalone site. Configure the host to serve `index.html` for unknown non-file paths so direct visits and refreshes on the React routes work. An Apache `.htaccess` and a Netlify `_redirects` file are included in the build. Do not replace the legacy site’s root configuration unless intentionally migrating it to this app. The default configuration assumes deployment at the domain root.
