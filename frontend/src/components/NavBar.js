"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 md:py-4 px-4 md:px-6">
        {/* LEFT — LOGO */}
        <Link href="/" className="flex items-center gap-2 md:gap-3">
          <Image
            src="/logo.jpg"
            alt="Bake House Logo"
            width={45}
            height={45}
            className="md:w-[55px] md:h-[55px]"
          />

          <div className="flex flex-col leading-tight">
            <span className="text-lg md:text-2xl font-semibold text-[#e26d86]">
              BAKE HOUSE
            </span>
            <span className="text-[10px] md:text-xs tracking-widest text-[#f5a1b0]">
              BREADS. CAKES. BROWNIES.
            </span>
          </div>
        </Link>

        {/* CENTER — DESKTOP MENU */}
        <NavigationMenu className="hidden lg:block">
          <NavigationMenuList className="flex gap-6 xl:gap-10">
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/"
                className="text-base xl:text-lg font-medium hover:text-pink-700 transition"
              >
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="/Shop"
                className="text-base xl:text-lg font-medium hover:text-pink-700 transition"
              >
                Shop
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="/Recipes"
                className="text-base xl:text-lg font-medium hover:text-pink-700 transition"
              >
                Recipes
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="/About"
                className="text-base xl:text-lg font-medium hover:text-pink-700 transition"
              >
                About
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="/Contact"
                className="text-base xl:text-lg font-medium hover:text-pink-700 transition"
              >
                Contact Us
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="/Account"
                className="text-base xl:text-lg font-medium hover:text-pink-700 transition"
              >
                Account
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* RIGHT — CART & MOBILE MENU */}
        <div className="flex items-center gap-2 md:gap-4">
          <Link href="/Cart" className="p-2 hover:bg-gray-100 rounded-full inline-block relative">
            <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-white">
          <nav className="flex flex-col py-4">
            <Link
              href="/"
              className="px-6 py-3 text-base font-medium hover:bg-pink-50 hover:text-pink-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/Shop"
              className="px-6 py-3 text-base font-medium hover:bg-pink-50 hover:text-pink-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop
            </Link>
            <Link
              href="/Recipes"
              className="px-6 py-3 text-base font-medium hover:bg-pink-50 hover:text-pink-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Recipes
            </Link>
            <Link
              href="/About"
              className="px-6 py-3 text-base font-medium hover:bg-pink-50 hover:text-pink-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              href="/Contact"
              className="px-6 py-3 text-base font-medium hover:bg-pink-50 hover:text-pink-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Link
              href="/Account"
              className="px-6 py-3 text-base font-medium hover:bg-pink-50 hover:text-pink-700 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Account
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
