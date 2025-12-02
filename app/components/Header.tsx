"use client"
import Link from "next/link";
import { ShoppingCart, Search, User } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full">
      {/* Banner */}
      <div className="bg-black text-white text-center py-2 text-sm">
        Sign up and get 20% off to your first order.{" "}
        <span className="underline cursor-pointer">Sign Up Now</span>
      </div>

      {/* Main Header */}
      <div className="bg-white text-black">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4">

          {/* Logo */}
          <h1 className="text-3xl font-black tracking-wide">
            shop.co
          </h1>

          {/* Nav */}
          <nav className="flex gap-6 text-base font-medium">
            <Link  href="/">Shop</Link>
            <Link href="/sale">On Sale</Link>
            <Link href="/new">New Arrivals</Link>
            <Link href="/brands">Brands</Link>
          </nav>

          {/* Search + Icons */}
          <div className="flex items-center gap-4">

            <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-full w-120">
              <Search size={18} className="text-black" />
              <input
                type="text"
                placeholder="Search for products…"
                className="bg-transparent outline-none text-black placeholder-gray-600"
              />
            </div>

            <Link href="/cart">
              <ShoppingCart size={22} className="cursor-pointer text-black" />
            </Link>

            <Link href="/account">
              <User size={22} className="cursor-pointer text-black" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}