# Deshi Bazar (দেশি বাজার), React Edition

An e-commerce storefront for handmade Bangladeshi products, rebuilt in React from my original
[vanilla JS version](https://github.com/Kamruzzaman-cse/deshi-bazar).

**Live demo:** https://deshi-bazar-react.vercel.app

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
- Fully responsive, from mobile to desktop

## Design

The visual identity borrows from Bangladeshi craft: dashed **nakshi kantha running stitches** for
dividers and focus rings, a **gamcha check** band in the header and footer, and the green and red
of the national flag. Typefaces are Bricolage Grotesque (headings) and Hind Siliguri (body, Bangla + English).

## Tech Stack

React 19 · Vite · Redux Toolkit · React Router · Tailwind CSS v4 · Deployed on Vercel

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
public/
└── images/        # optimized WebP product photos
src/
├── components/    # Navbar, Footer, ProductCard, FilterSidebar, QuantityControl, Toast, TrustList, Icons
├── pages/         # Home, Shop, ProductDetails, Cart, Checkout, Wishlist, NotFound
├── store/         # Redux store with cart, wishlist and UI (toast) slices
├── data/          # products.json
├── utils.js       # price formatting and delivery charge rules
├── App.jsx        # routes
└── main.jsx       # app entry with Redux Provider and Router
```

## What I Learned

- Moving from DOM manipulation to component-based UI
- Global state management with Redux Toolkit slices, selectors and `prepare` callbacks
- Persisting state to `localStorage` with a store subscription
- Client-side routing with React Router, including URL query parameters for search and filters
- Derived state with `useMemo` for filtering and sorting
- Form validation and accessible UI patterns (ARIA labels, focus styles, live regions)
- Deploying a single-page app to Vercel with client-side route rewrites

## Note

Product images are collected from the web for demo and learning purposes only. This is not a real store.

## Author

**Kamruzzaman Amit** · [GitHub](https://github.com/Kamruzzaman-cse) · [LinkedIn](https://linkedin.com/in/kamruzzaman-amit-dev)
