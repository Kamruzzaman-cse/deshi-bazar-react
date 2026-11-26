export default function QuantityControl({ value, onChange, min = 1, max = 99, size = "md" }) {
  const pad = size === "sm" ? "h-8 w-8" : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-stone-300">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className={`${pad} rounded-full text-lg hover:bg-mist disabled:opacity-30`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-8 text-center font-semibold" aria-live="polite">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className={`${pad} rounded-full text-lg hover:bg-mist disabled:opacity-30`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
