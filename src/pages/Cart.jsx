import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import QuantityControl from "../components/QuantityControl";
import { CartIcon } from "../components/Icons";
import {
  COUPONS,
  applyCoupon,
  removeFromCart,
  selectDiscount,
  selectSubtotal,
  updateQuantity,
} from "../store/cartSlice";
import { FREE_DELIVERY_THRESHOLD, formatPrice } from "../utils";

function FreeDeliveryBar({ amount }) {
  const remaining = FREE_DELIVERY_THRESHOLD - amount;
  const percent = Math.min(100, (amount / FREE_DELIVERY_THRESHOLD) * 100);
  return (
    <div className="rounded-2xl bg-brand-tint p-4">
      <p className="text-sm font-medium text-brand-dark">
        {remaining > 0
          ? `Add ${formatPrice(remaining)} more to get free delivery`
          : "You've unlocked free delivery"}
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const coupon = useSelector((s) => s.cart.coupon);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleCoupon = (e) => {
    e.preventDefault();
    const upper = code.trim().toUpperCase();
    if (COUPONS[upper]) {
      dispatch(applyCoupon(upper));
      setCode("");
      setError("");
    } else {
      setError(`"${code}" isn't a valid code. Try DESHI10.`);
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-dashed border-stone-300 text-ink-soft">
          <CartIcon width="32" height="32" />
        </span>
        <h1 className="mt-6 text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-ink-soft">Find a saree, a kantha or a gift for someone you love.</p>
        <Link to="/shop" className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">Your cart</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <section>
          <ul>
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 border-b border-dashed border-stone-300 py-6 first:pt-0">
                <Link to={`/product/${item.id}`} className="shrink-0">
                  <img src={item.image} alt={item.name} className="h-28 w-24 rounded-xl object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <Link to={`/product/${item.id}`} className="font-semibold hover:text-brand">{item.name}</Link>
                    <p className="text-sm text-ink-soft">{formatPrice(item.price)} each</p>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="mt-2 text-sm font-medium text-sindoor hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="flex items-center gap-6">
                    <QuantityControl
                      size="sm"
                      value={item.quantity}
                      max={item.stock}
                      onChange={(quantity) => dispatch(updateQuantity({ id: item.id, quantity }))}
                    />
                    <span className="w-24 text-right font-display text-lg font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/shop" className="mt-6 inline-block font-semibold text-brand hover:underline">
            Continue shopping
          </Link>
        </section>

        <aside className="h-fit space-y-5 rounded-3xl bg-mist p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold">Order summary</h2>
          <FreeDeliveryBar amount={subtotal - discount} />
          <dl className="space-y-3">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {discount > 0 && (
              <div className="flex justify-between text-brand">
                <dt>Discount ({coupon})</dt>
                <dd>−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between text-ink-soft"><dt>Delivery</dt><dd>Calculated at checkout</dd></div>
          </dl>
          <div className="stitch text-stone-300" />
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span><span className="font-display">{formatPrice(subtotal - discount)}</span>
          </div>

          {coupon ? (
            <p className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm">
              <span><b>{coupon}</b> applied</span>
              <button onClick={() => dispatch(applyCoupon(null))} className="font-medium text-sindoor hover:underline">
                Remove
              </button>
            </p>
          ) : (
            <form onSubmit={handleCoupon}>
              <div className="flex gap-2">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Coupon code"
                  aria-label="Coupon code"
                  className="min-w-0 flex-1 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand"
                />
                <button className="rounded-full bg-ink px-5 text-sm font-semibold text-white hover:bg-brand">Apply</button>
              </div>
              {error && <p className="mt-2 text-sm text-sindoor">{error}</p>}
            </form>
          )}

          <Link to="/checkout" className="block rounded-full bg-brand py-3.5 text-center font-semibold text-white hover:bg-brand-dark">
            Go to checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}
