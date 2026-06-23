"use client";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import RecipeCardSimple from "@/components/RecipeCardSimple";
import { recipes } from "@/data/recipes";
import { motion } from "framer-motion";

export default function RecipePage() {
  return (
    <>
      <Navbar />

      {/* Header */}
      <motion.div
        className="w-full bg-pink-100 py-16"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-center text-5xl font-serif font-semibold">
            Recipes You Can't Miss
          </h1>
        </div>
      </motion.div>

      {/* Recipes Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {recipes.map((recipe) => (
            <motion.div
              key={recipe.id}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
            >
              <RecipeCardSimple recipe={recipe} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Footer />
    </>
  );
}
