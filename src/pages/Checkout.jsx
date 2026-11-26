import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, selectDiscount, selectSubtotal } from "../store/cartSlice";
import { DELIVERY_CHARGE, formatPrice, getDeliveryCharge } from "../utils";

const initialForm = { name: "", phone: "", address: "", area: "inside", payment: "cod" };

const PAYMENTS = [
  { value: "cod", label: "Cash on delivery", text: "Pay the rider in cash" },
  { value: "bkash", label: "bKash", text: "Pay from your bKash account" },
  { value: "nagad", label: "Nagad", text: "Pay from your Nagad account" },
];

const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 3) errors.name = "Enter your full name (at least 3 letters)";
  if (!/^01[3-9]\d{8}$/.test(form.phone)) errors.phone = "Enter an 11-digit mobile number starting with 01";
  if (form.address.trim().length < 10) errors.address = "Add house, road and area so the rider can find you";
  return errors;
};

function Steps({ current }) {
  const steps = ["Cart", "Delivery details", "Order placed"];
  return (
    <ol className="flex items-center gap-3 text-sm">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center gap-3">
          <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${i <= current ? "bg-brand text-white" : "border-2 border-dashed border-stone-300 text-ink-soft"}`}>
            {i + 1}
          </span>
          <span className={i === current ? "font-semibold" : "text-ink-soft"}>{step}</span>
          {i < steps.length - 1 && <span className="stitch hidden w-8 text-stone-300 sm:block" />}
        </li>
      ))}
    </ol>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-sindoor">{error}</span>}
    </label>
  );
}

export default function Checkout() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const afterDiscount = subtotal - discount;
  const delivery = getDeliveryCharge(afterDiscount, form.area);
  const total = afterDiscount + delivery;

  if (order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <Steps current={2} />
        <div className="mt-10 rounded-[2rem] border-2 border-dashed border-brand p-10">
          <h1 className="text-4xl font-extrabold">ধন্যবাদ, {order.name}!</h1>
          <p className="mt-4 text-ink-soft">
            Order <b className="text-ink">#{order.id}</b> is placed. We'll call {order.phone} to confirm
            before delivery.
          </p>
          <p className="mt-6 font-display text-3xl font-bold">{formatPrice(order.total)}</p>
          <p className="text-sm text-ink-soft">{order.paymentLabel}</p>
          <Link to="/shop" className="mt-8 inline-block rounded-full bg-brand px-7 py-3 font-semibold text-white hover:bg-brand-dark">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setOrder({
      id: crypto.randomUUID().slice(0, 6).toUpperCase(),
      name: form.name.trim().split(" ")[0],
      phone: form.phone,
      total,
      paymentLabel: PAYMENTS.find((p) => p.value === form.payment).label,
    });
    dispatch(clearCart());
  };

  const input = (hasError) =>
    `w-full rounded-xl border px-4 py-3 outline-none focus:border-brand ${hasError ? "border-sindoor" : "border-stone-300"}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Steps current={1} />
      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <section className="space-y-6">
          <h1 className="text-4xl font-extrabold">Delivery details</h1>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={errors.name}>
              <input name="name" value={form.name} onChange={handleChange} autoComplete="name" className={input(errors.name)} />
            </Field>
            <Field label="Mobile number" error={errors.phone}>
              <input name="phone" value={form.phone} onChange={handleChange} inputMode="numeric" autoComplete="tel" placeholder="01XXXXXXXXX" className={input(errors.phone)} />
            </Field>
          </div>
          <Field label="Full address" error={errors.address}>
            <textarea name="address" rows="3" value={form.address} onChange={handleChange} autoComplete="street-address" placeholder="House, road, area, city" className={input(errors.address)} />
          </Field>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Delivery area</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[["inside", "Inside Dhaka"], ["outside", "Outside Dhaka"]].map(([value, label]) => (
                <label key={value} className={`cursor-pointer rounded-xl border-2 px-4 py-3 ${form.area === value ? "border-brand bg-brand-tint" : "border-stone-200"}`}>
                  <input type="radio" name="area" value={value} checked={form.area === value} onChange={handleChange} className="sr-only" />
                  <span className="block font-semibold">{label}</span>
                  <span className="text-sm text-ink-soft">
                    {getDeliveryCharge(afterDiscount, value) === 0 ? "Free delivery" : `৳${DELIVERY_CHARGE[value]} delivery`}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Payment method</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {PAYMENTS.map((p) => (
                <label key={p.value} className={`cursor-pointer rounded-xl border-2 px-4 py-3 ${form.payment === p.value ? "border-brand bg-brand-tint" : "border-stone-200"}`}>
                  <input type="radio" name="payment" value={p.value} checked={form.payment === p.value} onChange={handleChange} className="sr-only" />
                  <span className="block font-semibold">{p.label}</span>
                  <span className="text-sm text-ink-soft">{p.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <aside className="h-fit space-y-4 rounded-3xl bg-mist p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold">Your order</h2>
          <ul className="space-y-3">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 text-sm">
                <img src={i.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
                <span className="flex-1">{i.name} <span className="text-ink-soft">× {i.quantity}</span></span>
                <span className="font-semibold">{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="stitch text-stone-300" />
          <dl className="space-y-2">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-brand"><dt>Discount</dt><dd>−{formatPrice(discount)}</dd></div>}
            <div className="flex justify-between"><dt>Delivery</dt><dd>{delivery === 0 ? "Free" : formatPrice(delivery)}</dd></div>
            <div className="flex justify-between pt-2 text-xl font-bold"><dt>Total</dt><dd className="font-display">{formatPrice(total)}</dd></div>
          </dl>
          <button type="submit" className="w-full rounded-full bg-brand py-3.5 font-semibold text-white hover:bg-brand-dark">
            Place order
          </button>
        </aside>
      </form>
    </div>
  );
}
