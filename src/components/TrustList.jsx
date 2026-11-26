import { CashIcon, ReturnIcon, TruckIcon } from "./Icons";

const items = [
  { icon: CashIcon, title: "Cash on delivery", text: "Pay when it reaches you" },
  { icon: TruckIcon, title: "Free delivery over ৳5,000", text: "2–5 days across Bangladesh" },
  { icon: ReturnIcon, title: "7-day easy return", text: "If it isn't right, send it back" },
];

export default function TrustList({ compact = false }) {
  return (
    <ul className={compact ? "space-y-3" : "grid gap-6 sm:grid-cols-3"}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
            <Icon />
          </span>
          <span>
            <span className="block font-semibold">{title}</span>
            <span className="text-sm text-ink-soft">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
