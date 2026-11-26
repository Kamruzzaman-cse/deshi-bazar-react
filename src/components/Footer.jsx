import { Link } from "react-router-dom";
import products from "../data/products.json";

const categories = [...new Set(products.map((p) => p.category))];
const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-stone-300">
      <div className="gamcha h-1.5" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl font-extrabold text-white">দেশি বাজার</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Handmade sarees, kantha, terracotta and more from artisans across Bangladesh.
            Cash on delivery all over the country.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Shop</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c}>
                <Link to={`/shop?category=${encodeURIComponent(c)}`} className="hover:text-white">{c}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Help</h3>
          <ul className="space-y-2 text-sm">
            <li>Delivery in 2–5 days</li>
            <li>Free delivery over ৳5,000</li>
            <li>7-day easy return</li>
            <li><Link to="/wishlist" className="hover:text-white">Your wishlist</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm sm:flex-row">
          <p className="text-stone-400">© {year} Deshi Bazar. All rights reserved.</p>
          <p className="text-stone-400">
            Designed &amp; built by{" "}
            <a
              href="https://linkedin.com/in/kamruzzaman-amit-dev"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline decoration-turmeric decoration-dashed underline-offset-4 hover:text-turmeric"
            >
              Kamruzzaman Amit
            </a>
            {" · "}
            <a
              href="https://github.com/Kamruzzaman-cse"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
