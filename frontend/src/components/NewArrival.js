"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const products = [
  {
    name: "Caramel Brownie",
    oldPrice: "$25.00",
    newPrice: "$23.00",
    image: "/caramel.jpg",
  },
  {
    name: "Chocolate Chip Cookies",
    oldPrice: "$25.00",
    newPrice: "$23.00",
    image: "/cookies.png",
  },
  {
    name: "Triple Chocolate Mousse",
    oldPrice: "$20.00",
    newPrice: "$18.00",
    image: "/triple.png",
  },
  {
    name: "Raspberry Pies Mini",
    oldPrice: "$15.00",
    newPrice: "$30.00",
    image: "/piemini.jpg",
  },
];

// Repeat products list
const repeatedProducts = [...products, ...products, ...products];

export default function NewArrival() {
  return (
    <section className="py-20 px-6">
      <h2 className="text-center text-4xl font-serif font-semibold mb-16">
        New Arrival
      </h2>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        speed={900}
        spaceBetween={35}
        slidesPerView={4}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="relative"
      >
        {repeatedProducts.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white border rounded-3xl shadow-md hover:shadow-xl transition p-6 relative text-center h-[380px] flex flex-col justify-between">
              <span className="absolute top-4 right-4 bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow">
                Sale
              </span>

              <img
                src={item.image}
                alt={item.name}
                className="w-40 h-40 mx-auto object-contain"
              />

              <h3 className="text-xl font-semibold">{item.name}</h3>

              <div>
                <span className="line-through text-gray-500 mr-2">
                  {item.oldPrice}
                </span>
                <span className="text-black font-bold text-lg">
                  {item.newPrice}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* GLOBAL CSS FOR BLACK ARROWS */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #000 !important;     /* black arrow color */
          font-weight: bold;
        }
      `}</style>
    </section>
  );
}