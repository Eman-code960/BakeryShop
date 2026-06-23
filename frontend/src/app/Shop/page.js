"use client";
import { useState } from "react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, productCategories } from "@/data/products";
import { motion } from "framer-motion";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <motion.div
        className="w-full bg-pink-100 py-6 md:py-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="text-center text-sm md:text-base text-gray-600 mb-2">
            Home / Shop
          </p>
          <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-serif font-semibold">
            Shop
          </h1>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

          {/* Sidebar */}
          <motion.aside
            className="w-full lg:w-64 flex-shrink-0"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-serif font-semibold mb-4 md:mb-6">
              Categories
            </h2>

            {/* Mobile horizontal scroll */}
            <div className="lg:hidden flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
              <button
                onClick={() => setSelectedCategory("All")}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition ${
                  selectedCategory === "All"
                    ? "bg-pink-400 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                All
              </button>

              {productCategories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition ${
                    selectedCategory === cat.name
                      ? "bg-pink-400 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {cat.name} ({cat.count})
                </button>
              ))}
            </div>

            {/* Desktop vertical list */}
            <ul className="hidden lg:block space-y-3">
              <li>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className={`text-lg hover:text-pink-400 transition ${
                    selectedCategory === "All"
                      ? "text-pink-400 font-medium"
                      : ""
                  }`}
                >
                  All
                </button>
              </li>

              {productCategories.map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`text-lg hover:text-pink-400 transition ${
                      selectedCategory === cat.name
                        ? "text-pink-400 font-medium"
                        : ""
                    }`}
                  >
                    {cat.name} ({cat.count})
                  </button>
                </li>
              ))}
            </ul>
          </motion.aside>

          {/* Products Grid */}
          <main className="flex-1">
            <motion.div
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm md:text-base text-gray-600">
                Showing 1–{filteredProducts.length} of {filteredProducts.length} results
              </p>
              <select className="border border-gray-300 rounded px-3 md:px-4 py-2 text-sm md:text-base w-full sm:w-auto">
                <option>Default sorting</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.15 },
                },
              }}
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </main>
        </div>
      </div>

      <Footer />
    </>
  );
}
