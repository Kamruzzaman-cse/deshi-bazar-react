import { StarIcon } from "./Icons";

export default function Rating({ value }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm text-ink-soft" aria-label={`Rated ${value} out of 5`}>
      <StarIcon className="text-turmeric" />
      {value}
    </span>
  );
}
