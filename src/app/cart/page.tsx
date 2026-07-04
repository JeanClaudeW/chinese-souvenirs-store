"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";

export default function CartPage() {
  const { cart, subtotal, removeFromCart, updateQuantity } = useCart();

  if (!cart.length) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center rounded-[2rem] border border-black/10 bg-white p-10 text-center shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-semibold text-zinc-900">Your cart is empty</h1>
        <p className="mt-3 max-w-md text-lg text-zinc-600">Select a few treasured keepsakes and return here when you are ready.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-[#c8102e] px-5 py-3 font-semibold text-white">
          Explore the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-4">
        {cart.map((item) => (
          <div key={item.id} className="flex flex-col gap-4 rounded-[2rem] border border-black/10 bg-white p-4 shadow-[0_20px_50px_rgba(0,0,0,0.07)] sm:flex-row sm:items-center sm:p-6">
            <div className="h-28 w-full overflow-hidden rounded-[1.2rem] sm:w-32">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold text-zinc-900">{item.name}</h2>
                  <p className="text-sm text-zinc-500">{item.category}</p>
                </div>
                <p className="text-base font-semibold text-zinc-900">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-2 py-2">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="h-8 w-8 rounded-full text-lg text-zinc-700 hover:bg-zinc-200">−</button>
                  <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="h-8 w-8 rounded-full text-lg text-zinc-700 hover:bg-zinc-200">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="rounded-full border border-zinc-200 px-3 py-2 text-sm font-semibold text-zinc-600 transition hover:border-[#c8102e] hover:text-[#c8102e]">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <aside className="rounded-[2rem] border border-black/10 bg-[#fff8f8] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c8102e]">Summary</p>
        <h2 className="mt-3 text-2xl font-semibold text-zinc-900">Ready for checkout</h2>
        <div className="mt-6 space-y-3 text-sm text-zinc-700">
          <div className="flex items-center justify-between"><span>Items</span><span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span></div>
          <div className="flex items-center justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex items-center justify-between"><span>Shipping</span><span>Free</span></div>
        </div>
        <div className="mt-6 border-t border-zinc-200 pt-6 text-base font-semibold text-zinc-900">
          <div className="flex items-center justify-between"><span>Total</span><span>${subtotal.toFixed(2)}</span></div>
        </div>
        <Link href="/checkout" className="mt-8 inline-flex w-full justify-center rounded-full bg-[#c8102e] px-4 py-3 font-semibold text-white transition hover:bg-[#a20f25]">
          Proceed to Checkout
        </Link>
      </aside>
    </div>
  );
}
