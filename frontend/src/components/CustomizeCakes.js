"use client";
import Image from "next/image";
import React from "react";

export default function CustomizeCakes() {
  return (
    <div className="w-full py-14 bg-gray-100">
      {/* Heading */}
      <h2 className="text-center text-4xl font-serif text-gray-700 mb-12">
        Customize Your Cakes
      </h2>

      {/* 3 Columns */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        
        {/* Box 1 */}
        <div>
          <Image
            src="/cake1.jpg"
            alt="Customize Your Design"
            width={160}
            height={160}
            className="mx-auto"
          />
          <h3 className="text-2xl font-semibold text-gray-800 mt-4">
            Customize Your Design
          </h3>
          <p className="mt-3 text-gray-600 px-4">
            Bring your vision to life! Choose your favorite flavors, fillings,
            and a design that reflects your unique style.
          </p>
        </div>

        {/* Box 2 */}
        <div>
          <Image
            src="/cake2.jpg"
            alt="Place Your Order"
            width={160}
            height={160}
            className="mx-auto"
          />
          <h3 className="text-2xl font-semibold text-gray-800 mt-4">
            Place Your Order
          </h3>
          <p className="mt-3 text-gray-600 px-4">
            Simply share your ideas with us, and we’ll take care of the rest.
            Our easy ordering process ensures your perfect cake is just a step away.
          </p>
        </div>

        {/* Box 3 */}
        <div>
          <Image
            src="/cake4.jpg"
            alt="Delivered In 3 Hours"
            width={160}
            height={160}
            className="mx-auto"
          />
          <h3 className="text-2xl font-semibold text-gray-800 mt-4">
            Delivered In 3 Hours
          </h3>
          <p className="mt-3 text-gray-600 px-4">
            Your customized cake will be freshly baked, beautifully crafted, and
            delivered to your doorstep in just 3 hours.
          </p>
        </div>

      </div>

      {/* Button */}
      <div className="text-center mt-12">
        <button className="px-10 py-3 rounded-full bg-pink-200 hover:bg-pink-300 text-gray-800 font-semibold shadow">
          Order Now
        </button>
      </div>
    </div>
  );
}
