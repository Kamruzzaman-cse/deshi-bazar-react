import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCartCount } from "../store/cartSlice";
import { CartIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";

const links = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/shop?category=Nakshi%20Kantha", label: "Nakshi Kantha" },
  { to: "/shop?category=Sarees", label: "Sarees" },
];

function SearchForm({ onDone, className = "" }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
    onDone?.();
  };

  return (
    <form onSubmit={handleSubmit} role="search" className={`relative ${className}`}>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-soft" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search saree, kantha, lamp..."
        aria-label="Search products"
        className="w-full rounded-full border border-stone-300 bg-mist py-2 pr-4 pl-10 text-sm outline-none focus:border-brand focus:bg-white"
      />
    </form>
  );
}

function CountBadge({ count, color }) {
  if (count === 0) return null;
  return (
    <span className={`absolute -top-1.5 -right-2 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold text-white ${color}`}>
      {count}
    </span>
  );
}

// React Router's NavLink ignores the query string, so match path + query ourselves
function useIsActive() {
  const { pathname, search } = useLocation();
  const current = pathname + search;
  const queryLinks = links.filter((l) => l.to.includes("?")).map((l) => l.to);
  return (to) => {
    if (to === "/") return pathname === "/";
    if (to === "/shop") return pathname === "/shop" && !queryLinks.includes(current);
    return current === to;
  };
}

export default function Navbar() {
  const isActive = useIsActive();
  const cartCount = useSelector(selectCartCount);
  const wishCount = useSelector((s) => s.wishlist.ids.length);
  const [open, setOpen] = useState(false);

  const linkClass = (to) =>
    `py-1 font-medium transition-colors hover:text-brand ${isActive(to) ? "text-brand" : "text-ink-soft"}`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur">
      <div className="gamcha h-1.5" />
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
        <button
          onClick={() => setOpen(true)}
          className="-ml-1 p-1 md:hidden"
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>

        <Link to="/" className="flex shrink-0 flex-col leading-none">
          <span className="font-display text-2xl font-extrabold text-brand">দেশি বাজার</span>
          <span className="text-xs font-medium text-ink-soft">Deshi Bazar</span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {links.map((l) => (
            <Link key={l.label} to={l.to} aria-current={isActive(l.to) ? "page" : undefined} className={linkClass(l.to)}>
              {l.label}
            </Link>
          ))}
        </nav>

        <SearchForm className="ml-auto hidden w-64 lg:block" />

        <div className="ml-auto flex items-center gap-5 lg:ml-0">
          <Link to="/wishlist" className="relative text-ink hover:text-sindoor" aria-label={`Wishlist, ${wishCount} items`}>
            <HeartIcon />
            <CountBadge count={wishCount} color="bg-sindoor" />
          </Link>
          <Link to="/cart" className="relative text-ink hover:text-brand" aria-label={`Cart, ${cartCount} items`}>
            <CartIcon />
            <CountBadge count={cartCount} color="bg-brand" />
          </Link>
        </div>
      </div>
      <div className="stitch text-stone-200" />

      {open && (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} />
          <div className="toast-in absolute inset-y-0 left-0 flex w-72 flex-col gap-6 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-extrabold text-brand">দেশি বাজার</span>
              <button onClick={() => setOpen(false)} aria-label="Close menu"><CloseIcon /></button>
            </div>
            <SearchForm onDone={() => setOpen(false)} />
            <nav className="flex flex-col gap-3 text-lg">
              {links.map((l) => (
                <Link key={l.label} to={l.to} aria-current={isActive(l.to) ? "page" : undefined} className={linkClass(l.to)} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              ))}
              <Link to="/wishlist" className={linkClass("/wishlist")} onClick={() => setOpen(false)}>Wishlist</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
