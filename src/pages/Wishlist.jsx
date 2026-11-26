import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import { HeartIcon } from "../components/Icons";

export default function Wishlist() {
  const ids = useSelector((s) => s.wishlist.ids);
  const items = products.filter((p) => ids.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-stone-300 text-sindoor">
          <HeartIcon width="32" height="32" />
        </span>
        <h1 className="mt-6 text-3xl font-bold">No saved items yet</h1>
        <p className="mt-2 text-ink-soft">Tap the heart on any product to save it here for later.</p>
        <Link to="/shop" className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">Your wishlist</h1>
      <p className="mt-1 text-ink-soft">{items.length} saved items</p>
      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
