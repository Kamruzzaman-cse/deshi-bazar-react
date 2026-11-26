import { Link } from "react-router-dom";
import products from "../data/products.json";
import ProductCard from "../components/ProductCard";
import TrustList from "../components/TrustList";

const byId = (id) => products.find((p) => p.id === id);

// hand-picked cover photo per category; falls back to the first product
const CATEGORY_COVER = { Gamcha: 14, Handicraft: 23, "Home Decor": 31, Jewellery: 46 };

const categories = [...new Set(products.map((p) => p.category))].map((name) => ({
  name,
  image: (byId(CATEGORY_COVER[name]) ?? products.find((p) => p.category === name)).image,
  count: products.filter((p) => p.category === name).length,
}));

const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
const giftPicks = products.filter((p) => p.price <= 1000).slice(0, 4);

function SectionHeader({ title, linkTo, linkLabel }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>
      {linkTo && (
        <Link to={linkTo} className="shrink-0 font-semibold text-brand hover:underline">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const saree = byId(1);
  const kantha = byId(16);
  const lamps = byId(35);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-16">
        <div>
          <p className="text-lg font-medium text-sindoor">দেশের কারিগরদের হাতে তৈরি</p>
          <h1 className="mt-3 text-[2.6rem] leading-[1.04] font-extrabold sm:text-5xl md:text-6xl lg:text-7xl">
            Handmade across Bangladesh, delivered to your door.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Jamdani from Rupganj, kantha from Jessore, terracotta and bamboo from village
            workshops. Every piece is made by hand.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="rounded-full bg-brand px-7 py-3.5 font-semibold text-white hover:bg-brand-dark">
              Shop all products
            </Link>
            <Link
              to="/shop?category=Nakshi%20Kantha"
              className="rounded-full border-2 border-dashed border-ink/30 px-7 py-3 font-semibold hover:border-brand hover:text-brand"
            >
              Browse Nakshi Kantha
            </Link>
          </div>
        </div>

        <div className="relative grid h-[380px] grid-cols-2 grid-rows-2 gap-3 sm:h-[460px] sm:gap-4 md:h-[540px]">
          <Link to={`/product/${saree.id}`} className="row-span-2 overflow-hidden rounded-[2rem]">
            <img src={saree.image} alt={saree.name} className="h-full w-full object-cover" />
          </Link>
          <Link to={`/product/${kantha.id}`} className="overflow-hidden rounded-[2rem] outline-2 outline-offset-4 outline-sindoor outline-dashed">
            <img src={kantha.image} alt={kantha.name} className="h-full w-full object-cover" />
          </Link>
          <Link to={`/product/${lamps.id}`} className="overflow-hidden rounded-[2rem]">
            <img src={lamps.image} alt={lamps.name} className="h-full w-full object-cover" />
          </Link>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <TrustList />
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionHeader title="Shop by category" linkTo="/shop" linkLabel="See all products" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className="group">
              <div className="aspect-square overflow-hidden rounded-full bg-mist outline-2 outline-offset-4 outline-transparent outline-dashed transition group-hover:outline-brand">
                <img src={c.image} alt="" className="h-full w-full object-cover" />
              </div>
              <p className="mt-3 text-center font-semibold group-hover:text-brand">{c.name}</p>
              <p className="text-center text-sm text-ink-soft">{c.count} products</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Top rated */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionHeader title="Loved by our customers" linkTo="/shop" linkLabel="Shop all" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {topRated.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Artisan story */}
      <section className="mx-auto mt-24 max-w-6xl px-4">
        <div className="grid overflow-hidden rounded-[2rem] bg-ink text-white md:grid-cols-2">
          <img src={byId(19).images[1]} alt="An artisan stitching a red nakshi kantha" className="h-72 w-full object-cover md:h-full" />
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-bold md:text-4xl">One kantha, many weeks of stitching</h2>
            <div className="stitch my-6 w-24 text-turmeric" />
            <p className="leading-relaxed text-stone-300">
              A nakshi kantha is stitched by hand, one running stitch at a time, often by a group
              of women working together over several weeks. When you buy one, the money goes back
              to the village it came from.
            </p>
            <Link
              to="/shop?category=Nakshi%20Kantha"
              className="mt-8 inline-block rounded-full bg-turmeric px-7 py-3 font-semibold text-ink hover:bg-white"
            >
              Shop Nakshi Kantha
            </Link>
          </div>
        </div>
      </section>

      {/* Gifts */}
      <section className="mx-auto max-w-6xl px-4 pt-20">
        <SectionHeader title="Gifts under ৳1,000" linkTo="/shop?sort=price-asc" linkLabel="More low-price picks" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {giftPicks.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
