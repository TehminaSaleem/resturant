# Velora Café — Restaurant Website Template

A responsive, accessible restaurant and café template built with React, TypeScript, TanStack Start, and Tailwind CSS. It includes Home, Menu, About, Gallery, Reservation, and Contact pages.

## Start the project

```bash
npm install
npm run dev
```

Open the local address shown in your terminal.

## Customize the whole website

All restaurant-specific content lives in one file:

`src/config/site.ts`

Change the restaurant name, tagline, contact details, navigation, hero copy, menu categories and prices, gallery, reviews, opening hours, social links, reservation message, and SEO text there. The TypeScript interfaces at the top of the file show the expected format.

## Replace images

Images are stored locally in `public/images`—there are no externally hosted image links. Replace a file while keeping the same filename, or add a new image and update its `/images/your-file.jpg` path in `src/config/site.ts`.

Included image files:

- `restaurant-hero.jpg`
- `signature-brunch.jpg`
- `truffle-pasta.jpg`
- `pistachio-dessert.jpg`

For best results, use JPG or WebP images at least 1600px wide. Compress large images before uploading.

## Theme and typography

Global colours and typography are defined in `src/styles.css`. Change the semantic colour variables under `:root` to rebrand every page consistently.

## Reservation form

The included form provides a polished front-end confirmation state. Connect the submit handler in `src/routes/reservation.tsx` to your preferred booking service or email provider before using it for a live restaurant.

## Production build

```bash
npm run build
npm run preview
```
