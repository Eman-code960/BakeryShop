"use client";

import Image from "next/image";
import { MdEmail, MdPhone } from "react-icons/md";
import { FaFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-white border-t pt-10 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr_1.2fr] gap-16">
        {/* COLUMN 1 — LOGO + CONTACT + SOCIAL */}
        <div>
          {/* LOGO + TEXT */}
          <div className="flex items-center gap-2">
            <Image
              src="/logo.jpg"
              alt="Bake House Logo"
              width={60}
              height={60}
            />
            <div className="flex flex-col leading-tight">
              <span className="text-2xl font-semibold text-[#e26d86]">
                BAKE HOUSE
              </span>
              <span className="text-xs tracking-wider text-[#f5a1b0]">
                BREADS. CAKES. BROWNIES.
              </span>
            </div>
          </div>

          {/* CONTACT DETAILS */}
          <div className="mt-20 space-y-5">
            <p className="flex items-center gap-3 text-gray-700 text-lg">
              <MdEmail className="text-pink-400" size={24} />
              bakehouse@gmail.com
            </p>

            <p className="flex items-center gap-3 text-gray-700 text-lg">
              <MdPhone className="text-pink-400" size={24} />
              0315 144 0754            </p>
          </div>

          {/* SOCIAL ICONS */}
          <div className="w-full flex text-center gap-10 mt-14 pt-5 text-[32px] text-gray-800">
            <FaFacebook className="cursor-pointer hover:text-pink-500" />
            <FaTwitter className="cursor-pointer hover:text-pink-500" />
            <FaWhatsapp className="cursor-pointer hover:text-pink-500" />
            <FaYoutube className="cursor-pointer hover:text-pink-500" />
            <FaInstagram className="cursor-pointer hover:text-pink-500" />
          </div>
        </div>

        {/* COLUMN 2 — COMPANY */}
        <div className="mt-4">
          <h3 className="text-2xl font-semibold mb-8">COMPANY</h3>
          <ul className="space-y-5 text-gray-700 text-lg">
            <li className="hover:text-pink-500 cursor-pointer">Home</li>
            <li className="hover:text-pink-500 cursor-pointer">Shop</li>
            <li className="hover:text-pink-500 cursor-pointer">Recipes</li>
            <li className="hover:text-pink-500 cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* COLUMN 3 — INFORMATION */}
        <div className="mt-4">
          <h3 className="text-2xl font-semibold mb-8">INFORMATION</h3>
          <ul className="space-y-5 text-gray-700 text-lg">
            <li className="hover:text-pink-500 cursor-pointer">Account</li>
            <li className="hover:text-pink-500 cursor-pointer">
              Customer Support
            </li>
            <li className="hover:text-pink-500 cursor-pointer">FAQ's</li>
            <li className="hover:text-pink-500 cursor-pointer">Terms Of Use</li>
          </ul>
        </div>

        {/* COLUMN 4 — NEWSLETTER */}
        <div className="mt-4">
          <h3 className="text-2xl font-semibold mb-6 leading-snug">
            Subscribe To Our <br /> Newsletter
          </h3>

          <div className="border border-gray-300 p-5 rounded-md w-[320px]">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full text-lg outline-none"
            />
          </div>

          <button className="mt-6 w-[320px] py-4 bg-pink-200 border border-blue-300 hover:bg-pink-300 text-lg rounded-md">
            Subscribe
          </button>
        </div>
      </div>

      <div className="border-t mt-16 pt-6 text-center text-gray-600 text-lg">
        Copyright © 2025 Bakery | Powered by Responsive Theme
      </div>
    </footer>
  );
}
