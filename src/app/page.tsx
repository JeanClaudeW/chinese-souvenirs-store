import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <div className="space-y-8">
      <section className="grid gap-6 overflow-hidden rounded-[2.2rem] border border-black/10 bg-white p-4 shadow-[0_30px_80px_rgba(0,0,0,0.08)] lg:grid-cols-[1.05fr_0.95fr] lg:p-0">
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#c8102e]">Authentic Chinese treasures</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Bring home the elegance of heritage craftsmanship.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-zinc-600">
              Curated keepsakes, refined décor, and souvenir gifts inspired by timeless Chinese artistry.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-[#c8102e] px-5 py-3 font-semibold text-white transition hover:bg-[#a20f25]">
              Shop collection
            </Link>
            <Link href="/cart" className="rounded-full border border-zinc-300 px-5 py-3 font-semibold text-zinc-700 transition hover:border-[#c8102e] hover:text-[#c8102e]">
              View cart
            </Link>
          </div>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-[1.7rem] lg:min-h-[560px]">
          <Image
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80"
            alt="Chinese souvenir display"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
          <div className="absolute bottom-6 left-6 rounded-[1.4rem] border border-white/30 bg-white/80 px-4 py-3 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c8102e]">Featured gift</p>
            <p className="mt-1 text-lg font-semibold text-zinc-900">Red Lantern Pair</p>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c8102e]">Highlighted pieces</p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-900">The season’s favorites</h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-zinc-600 transition hover:text-[#c8102e]">
            View all
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
