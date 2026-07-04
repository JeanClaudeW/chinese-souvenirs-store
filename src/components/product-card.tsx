"use client";

import Image from "next/image";
import { useCart } from "@/components/cart-provider";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c8102e] backdrop-blur">
          {product.category}
        </div>
      </div>
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-zinc-900">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{product.description}</p>
          </div>
          <p className="text-sm font-semibold text-zinc-900">${product.price}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="w-full rounded-full bg-[#c8102e] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a20f25]"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
