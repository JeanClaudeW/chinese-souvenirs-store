"use client";

import { useMemo, useState } from "react";
import { categories, products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
      const priceMatch =
        priceFilter === "All" ||
        (priceFilter === "Under 30" && product.price < 30) ||
        (priceFilter === "30-45" && product.price >= 30 && product.price <= 45) ||
        (priceFilter === "Above 45" && product.price > 45);
      return categoryMatch && priceMatch;
    });
  }, [selectedCategory, priceFilter]);

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c8102e]">Curated collection</p>
            <h1 className="mt-2 text-3xl font-semibold text-zinc-900 sm:text-4xl">Discover timeless Chinese souvenirs</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none">
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)} className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none">
              <option value="All">All prices</option>
              <option value="Under 30">Under $30</option>
              <option value="30-45">$30 - $45</option>
              <option value="Above 45">Above $45</option>
            </select>
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
