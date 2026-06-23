"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/categories";
import CrowdFavourites from "@/components/CrowdFavourites";
import NewArrival from "@/components/NewArrival";
import CustomizeCakes from "@/components/CustomizeCakes";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/NavBar";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ----------------------- HERO SECTION ----------------------- */}
      <section className="relative w-full h-[350px] sm:h-[450px] md:h-[550px] lg:h-[650px] overflow-hidden">
        <Image
          src="/cake.jpg"
          alt="Dessert Background"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 flex items-center px-4 sm:px-8 md:px-12 lg:px-20">
          <motion.div
            className="max-w-xl sm:max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight drop-shadow">
              Cakes And Desserts <br className="hidden sm:block" /> That You
              Can't Resist
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-gray-800 max-w-lg drop-shadow">
              Freshly baked delights crafted with love. From pastries to decadent
              cakes, we bring sweetness to your everyday moments.
            </p>

            <Button className="mt-5 md:mt-6 bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full text-sm sm:text-lg">
              Buy Now
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ----------------------- CATEGORY SECTION (ANIMATED) ----------------------- */}
      <section className="py-12 sm:py-16 md:py-20">
        <motion.h2
          className="text-center text-2xl sm:text-3xl md:text-4xl font-serif font-semibold mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Satisfy your Cravings
        </motion.h2>

        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 md:gap-10 px-4">
          {" "}
          {categories.map((item, index) => (
            <motion.div
              key={item.label}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 overflow-hidden rounded-full">
                <Image
                  src={item.image}
                  alt={item.label}
                  width={160}
                  height={160}
                  className="object-cover w-full h-full"
                />
              </div>
              <p className="mt-3 sm:mt-4 text-base sm:text-lg font-medium">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <CrowdFavourites />

      {/* ----------------------- CUPCAKE BANNER ----------------------- */}
      <section
        className="w-full h-[280px] sm:h-[350px] md:h-[420px] lg:h-[500px] bg-cover bg-center flex items-center justify-center px-4"
        style={{ backgroundImage: "url('/back.jpg')" }}
      >
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif tracking-wide drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] mb-4 sm:mb-6">
            Cupcake Bonanza
          </h1>
          <p className="text-white text-lg sm:text-xl md:text-2xl font-light tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] mb-1 sm:mb-2">
            Buy 4 Cupcakes Get 2 Free
          </p>
          <p className="text-white text-lg sm:text-xl md:text-2xl font-light tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] mb-6 sm:mb-8">
            Buy 9 Cupcakes Get 3 Free
          </p>

          <button className="px-6 py-2 sm:px-8 sm:py-3 bg-black text-white rounded-full font-semibold shadow-lg hover:bg-gray-100 transition text-sm sm:text-base">
            Add To Cart
          </button>
        </motion.div>
      </section>

      {/* ----------------------- CUSTOMIZE CAKES SECTION ANIMATION ----------------------- */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <CustomizeCakes />
      </motion.div>

      <NewArrival />
      <TestimonialsSection />
      <Footer />
    </>
  );
}
