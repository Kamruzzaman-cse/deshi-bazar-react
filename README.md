# Deshi Bazar (দেশি বাজার), React Edition

An e-commerce storefront for handmade Bangladeshi products, rebuilt in React from my original
[vanilla JS version](https://github.com/Kamruzzaman-cse/deshi-bazar).

**Live demo:** _add your Vercel link here_

## Features

- 46 handmade products across 8 categories (Sarees, Panjabi, Nakshi Kantha, Terracotta and more)
- Shop page with search, category, price and rating filters, sorting, and removable filter chips
- Bottom-sheet filters and slide-in menu on mobile
- Product page with image gallery, quantity selector, Buy now, breadcrumbs and related products
- Cart and wishlist managed by **Redux Toolkit**, saved in `localStorage`
- Toast notifications for cart and wishlist actions
- Free-delivery progress bar, coupon codes (`DESHI10`, `WELCOME20`)
- Checkout with step indicator, BD mobile number validation, delivery area and payment method (COD, bKash, Nagad)
- Accessible: keyboard focus styles, ARIA labels, reduced-motion support

## Design

The visual identity borrows from Bangladeshi craft: dashed **nakshi kantha running stitches** for
dividers and focus rings, a **gamcha check** band in the header and footer, and the green and red
of the national flag. Typefaces are Bricolage Grotesque (headings) and Hind Siliguri (body, Bangla + English).

## Tech Stack

React 19 · Vite · Redux Toolkit · React Router · Tailwind CSS v4

## Getting Started

```bash
git clone https://github.com/Kamruzzaman-cse/deshi-bazar-react.git
cd deshi-bazar-react
npm install
npm run dev
```

Then open http://localhost:5173

## Project Structure

```
src/
├── components/   # Navbar, Footer, ProductCard, FilterSidebar, CartItem
├── pages/        # Home, Shop, ProductDetails, Cart, Checkout, NotFound
├── store/        # Redux store and cart slice
├── data/         # products.json
public/images/    # optimized WebP product photos
└── utils.js      # price formatting, delivery charges
```

## What I Learned

- Moving from DOM manipulation to component-based UI
- Global state management with Redux Toolkit slices and selectors
- Client-side routing with React Router
- Derived state with `useMemo` for filtering and sorting

## Note

Product images are collected from the web for demo and learning purposes only. This is not a real store.

## Author

**Kamruzzaman Amit** · [GitHub](https://github.com/Kamruzzaman-cse) · [LinkedIn](https://linkedin.com/in/kamruzzaman-amit-dev)
