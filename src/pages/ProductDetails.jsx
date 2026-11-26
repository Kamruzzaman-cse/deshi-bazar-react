import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import products from "../data/products.json";
import { addToCart } from "../store/cartSlice";
import { toggleWishlist } from "../store/wishlistSlice";
import { showToast } from "../store/uiSlice";
import ProductCard from "../components/ProductCard";
import QuantityControl from "../components/QuantityControl";
import TrustList from "../components/TrustList";
import Rating from "../components/Rating";
import { HeartIcon } from "../components/Icons";
import { formatPrice } from "../utils";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-3xl font-bold">This product isn't available</h1>
        <p className="mt-2 text-ink-soft">It may have been removed. Browse the shop to find something similar.</p>
        <Link to="/shop" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white">Go to shop</Link>
      </div>
    );
  }

  // key resets image and quantity when moving between products
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wished = useSelector((s) => s.wishlist.ids.includes(product.id));
  const [activeImage, setActiveImage] = useState(product.image);
  const [qty, setQty] = useState(1);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    dispatch(addToCart({ ...product, qty }));
    dispatch(showToast(`${qty} × ${product.name} added to cart`, { to: "/cart", label: "View cart" }));
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ ...product, qty }));
    navigate("/checkout");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
        <Link to="/" className="hover:text-brand">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-brand">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          {product.images.length > 1 && (
            <div className="flex gap-3 sm:flex-col">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(img)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-20 w-20 overflow-hidden rounded-xl border-2 border-dashed p-0.5 ${img === activeImage ? "border-brand" : "border-transparent"}`}
                >
                  <img src={img} alt="" className="h-full w-full rounded-lg object-cover" />
                </button>
              ))}
            </div>
          )}
          <img src={activeImage} alt={product.name} className="aspect-[4/5] w-full flex-1 rounded-[2rem] bg-mist object-cover" />
        </div>

        <div>
          <p className="font-medium text-sindoor">{product.category}</p>
          <h1 className="mt-2 text-4xl leading-tight font-extrabold">{product.name}</h1>
          <div className="mt-3 flex items-center gap-4">
            <Rating value={product.rating} />
            <span className={`text-sm font-medium ${product.stock <= 10 ? "text-sindoor" : "text-brand"}`}>
              {product.stock <= 10 ? `Only ${product.stock} left in stock` : "In stock"}
            </span>
          </div>
          <p className="mt-6 font-display text-4xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-prose leading-relaxed text-ink-soft">{product.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <QuantityControl value={qty} onChange={setQty} max={product.stock} />
            <button onClick={handleAdd} className="flex-1 rounded-full bg-brand px-8 py-3 font-semibold text-white hover:bg-brand-dark">
              Add to cart
            </button>
            <button
              onClick={() => dispatch(toggleWishlist(product.id))}
              aria-pressed={wished}
              aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
              className={`grid h-12 w-12 place-items-center rounded-full border border-stone-300 hover:border-sindoor ${wished ? "text-sindoor" : ""}`}
            >
              <HeartIcon filled={wished} />
            </button>
          </div>
          <button onClick={handleBuyNow} className="mt-3 w-full rounded-full border-2 border-ink py-3 font-semibold hover:bg-ink hover:text-white">
            Buy now
          </button>

          <div className="stitch my-8 text-stone-300" />
          <TrustList compact />
        </div>
      </div>

      {related.length > 0 && (
        <section className="pt-20">
          <h2 className="mb-8 text-3xl font-bold">More from {product.category}</h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
