"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/components/cart-provider";

const methods = [
  { name: "WeChat Pay", icon: "💬" },
  { name: "Alipay", icon: "🧧" },
  { name: "Bank Card", icon: "💳" },
];

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const [selectedMethod, setSelectedMethod] = useState(methods[0].name);
  const [isProcessing, setIsProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const shipping = useMemo(() => (subtotal > 120 ? 0 : 12), [subtotal]);
  const total = subtotal + shipping;

  const handlePay = () => {
    setIsProcessing(true);
    window.setTimeout(() => {
      setIsProcessing(false);
      setCompleted(true);
      clearCart();
    }, 1400);
  };

  if (completed) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center rounded-[2rem] border border-black/10 bg-white p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.08)]">
        <div className="mb-6 text-6xl">🎉</div>
        <h1 className="text-3xl font-semibold text-zinc-900">Payment successful</h1>
        <p className="mt-3 max-w-md text-lg text-zinc-600">
          Your order is confirmed and your keepsake collection is on its way.
        </p>
        <div className="mt-6 rounded-2xl bg-[#fff6f7] p-5 text-left">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c8102e]">Order summary</p>
          <p className="mt-2 text-sm text-zinc-700">Recipient: {name || "Guest"}</p>
          <p className="text-sm text-zinc-700">Payment method: {selectedMethod}</p>
          <p className="text-sm text-zinc-700">Items: {cart.length}</p>
          <p className="text-sm text-zinc-700">Total: ${total.toFixed(2)}</p>
        </div>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-[#c8102e] px-5 py-3 font-semibold text-white">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-[0_30px_80px_rgba(0,0,0,0.08)] sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c8102e]">Checkout</p>
        <h1 className="mt-3 text-3xl font-semibold text-zinc-900">Complete your order</h1>
        <div className="mt-6 space-y-4">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0" />
          <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="w-full rounded-2xl border border-zinc-200 px-4 py-3 outline-none ring-0" />
        </div>
        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-600">Payment method</p>
          <div className="mt-4 grid gap-3">
            {methods.map((method) => (
              <button
                key={method.name}
                onClick={() => setSelectedMethod(method.name)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left ${selectedMethod === method.name ? "border-[#c8102e] bg-[#fff6f7]" : "border-zinc-200 bg-white"}`}
              >
                <span className="text-sm font-semibold text-zinc-800">{method.icon} {method.name}</span>
                <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">Secure</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <aside className="rounded-[2rem] border border-black/10 bg-[#fdf7f7] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)] sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c8102e]">Summary</p>
        <div className="mt-5 space-y-3">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
              <div>
                <p className="font-semibold text-zinc-900">{item.name}</p>
                <p className="text-sm text-zinc-500">Qty {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold text-zinc-800">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 space-y-3 border-t border-zinc-200 pt-6 text-sm text-zinc-700">
          <div className="flex items-center justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="flex items-center justify-between"><span>Shipping</span><span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span></div>
          <div className="flex items-center justify-between text-base font-semibold text-zinc-900"><span>Total</span><span>${total.toFixed(2)}</span></div>
        </div>
        <button onClick={handlePay} disabled={isProcessing} className="mt-8 w-full rounded-full bg-[#c8102e] px-4 py-3 font-semibold text-white transition hover:bg-[#a20f25] disabled:cursor-not-allowed disabled:opacity-70">
          {isProcessing ? "Processing payment..." : `Pay with ${selectedMethod}`}
        </button>
      </aside>
    </div>
  );
}
