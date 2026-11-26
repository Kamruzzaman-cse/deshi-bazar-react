import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { toggleWishlist } from "../store/wishlistSlice";
import { showToast } from "../store/uiSlice";
import { formatPrice } from "../utils";
import { HeartIcon } from "./Icons";
import Rating from "./Rating";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wished = useSelector((s) => s.wishlist.ids.includes(product.id));
  const hoverImage = product.images[1];

  const handleAdd = () => {
    dispatch(addToCart(product));
    dispatch(showToast(`${product.name} added to cart`, { to: "/cart", label: "View cart" }));
  };

  const handleWish = () => {
    dispatch(toggleWishlist(product.id));
    dispatch(showToast(wished ? "Removed from wishlist" : "Saved to wishlist"));
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          {hoverImage && (
            <img
              src={hoverImage}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}
        </Link>
        {product.stock <= 10 && (
          <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-sindoor">
            Only {product.stock} left
          </span>
        )}
        <button
          onClick={handleWish}
          aria-pressed={wished}
          aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
          className={`absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow-sm transition hover:scale-110 ${wished ? "text-sindoor" : "text-ink"}`}
        >
          <HeartIcon filled={wished} width="18" height="18" />
        </button>
        <button
          onClick={handleAdd}
          className="absolute inset-x-3 bottom-3 rounded-full bg-brand py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-brand-dark md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus:translate-y-0 md:focus:opacity-100"
        >
          Add to cart
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <Link to={`/product/${product.id}`} className="font-medium leading-snug hover:text-brand">
            {product.name}
          </Link>
          <p className="mt-0.5 text-sm text-ink-soft">{product.category}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-display font-bold">{formatPrice(product.price)}</p>
          <Rating value={product.rating} />
        </div>
      </div>
    </article>
  );
}
