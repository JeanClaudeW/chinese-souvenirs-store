"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart-provider";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
  { href: "/checkout", label: "Checkout" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { itemCount, toast, dismissToast } = useCart();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(200,16,46,0.12),_transparent_50%)] text-zinc-900">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c8102e] text-sm font-semibold text-white">
              TS
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[0.24em] text-zinc-900">TREASURES</p>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">Chinese souvenirs</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition ${isActive ? "text-[#c8102e]" : "hover:text-zinc-900"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link href="/cart" className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:border-[#c8102e] hover:text-[#c8102e]">
            <span>Cart</span>
            <span className="rounded-full bg-[#c8102e] px-2 py-0.5 text-xs text-white">{itemCount}</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </main>

      <footer className="border-t border-black/10 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Crafted for elegant gifting and portfolio storytelling.</p>
          <p>hello@treasuresstudio.com · +86 21 5555 2024</p>
        </div>
      </footer>

      {toast ? (
        <div className="fixed bottom-5 right-5 z-40 rounded-2xl border border-[#c8102e]/20 bg-white px-4 py-3 shadow-xl">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-[#c8102e]">Added</span>
            <span className="text-sm text-zinc-600">{toast}</span>
            <button onClick={dismissToast} className="text-sm text-zinc-400 hover:text-zinc-900">
              ×
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
