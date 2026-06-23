"use client";
import Image from "next/image";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

const slideRight = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Header */}
      <motion.div
        className="w-full bg-pink-100 py-16"
        initial="hidden"
        animate="show"
        variants={fadeIn}
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-600 mb-2">Home / About</p>
          <h1 className="text-center text-5xl font-serif font-semibold">
            About Us
          </h1>
        </div>
      </motion.div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Our Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            className="relative h-[400px] rounded-lg overflow-hidden"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={slideLeft}
          >
            <Image src="/cake.jpg" alt="Our Story" fill className="object-cover" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={slideRight}
          >
            <h2 className="text-4xl font-serif font-semibold mb-6">
              Our Story
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to Bake House, where passion meets perfection in every
              bite. Founded with a love for baking and a commitment to quality,
              we've been serving our community with the finest breads, cakes,
              and brownies.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our journey began with a simple mission: to bring joy through
              freshly baked goods made with the finest ingredients. Every recipe
              is crafted with care, ensuring exceptional taste and quality.
            </p>
          </motion.div>
        </div>

        {/* What We Offer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="order-2 md:order-1"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={slideLeft}
          >
            <h2 className="text-4xl font-serif font-semibold mb-6">
              What We Offer
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              From artisan breads to decadent desserts, our menu features a wide
              variety of baked goods to satisfy every craving.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>• Fresh daily breads and pastries</li>
              <li>• Custom celebration cakes</li>
              <li>• Gourmet brownies and cookies</li>
              <li>• Seasonal specialties</li>
            </ul>
          </motion.div>

          <motion.div
            className="relative h-[400px] rounded-lg overflow-hidden order-1 md:order-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={slideRight}
          >
            <Image src="/recipe1.png" alt="What We Offer" fill className="object-cover" />
          </motion.div>
        </div>
      </div>

      {/* Bakers Section */}
      <motion.div
        className="max-w-6xl mx-auto px-6 py-20"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <h2 className="text-center text-5xl font-serif font-semibold mb-16">
          Meet Our Amazing Bakers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Baker Cards with Stagger Animation */}
          {[ 
            { name: "Eman Jamshed", role: "Pastry Chef", img: "/eman.jpg" },
            { name: "Faiza Mushtaq", role: "Cake Specialist", img: "/faiza.jpg" },
            { name: "Shaheer Ahmed", role: "Pastry Chef", img: "/shaheer.jpg" },
          ].map((baker, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6 relative">
                <Image
                  src={baker.img}
                  alt={baker.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-serif font-semibold">{baker.name}</h3>
              <p className="text-gray-600 mt-2">{baker.role}</p>
            </motion.div>
          ))}

        </div>
      </motion.div>

      <Footer />
    </>
  );
}
