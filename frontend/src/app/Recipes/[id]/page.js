"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import RecipeCardSimple from "@/components/RecipeCardSimple";
import { recipes } from "@/data/recipes";

export default function RecipeDetailPage() {
  const params = useParams();
  const recipe = recipes.find((r) => r.id === parseInt(params.id));

  if (!recipe) {
    return <div>Recipe not found</div>;
  }

  const otherRecipes = recipes.filter((r) => r.id !== recipe.id).slice(0, 3);

  return (
    <>
      <Navbar />

      {/* Hero Image */}
      <div className="relative w-full h-[400px]">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Recipe Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-serif font-semibold mb-4">
          {recipe.title}
        </h1>

        <div className="flex items-center gap-4 mb-8 text-gray-600">
          <span>By {recipe.author}</span>
          <span>•</span>
          <span>{recipe.date}</span>
        </div>

        {/* Ingredients */}
        <div className="bg-gray-50 p-8 rounded-lg mb-8">
          <h2 className="text-3xl font-serif font-semibold mb-6">Ingredients</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recipe.ingredients.map((ingredient, index) => (
              <p key={index} className="text-gray-700">
                {ingredient}
              </p>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="mb-12">
          <h2 className="text-3xl font-serif font-semibold mb-6">
            How To Proceed
          </h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {recipe.instructions}
          </p>
        </div>

        {/* Author Section */}
        <div className="bg-pink-100 p-8 rounded-lg flex items-center gap-6">
          <div className="w-24 h-24 bg-gray-300 rounded-full overflow-hidden relative">
            {recipe.authorPhoto ? (
              <Image
                src={recipe.authorPhoto}
                alt={recipe.author}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          <div>
            <h3 className="text-2xl font-semibold">{recipe.author}</h3>
          </div>
        </div>
      </div>

      {/* Social Icons */}
      <div className="border-t border-b border-gray-300 py-8">
        <div className="max-w-4xl mx-auto px-6 flex justify-center gap-8">
          <a href="#" className="text-gray-600 hover:text-gray-800">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
            </svg>
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-800">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01" />
            </svg>
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-800">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
            </svg>
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-800">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Discover New Recipes */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-serif font-semibold mb-12">
          Discover New Recipes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {otherRecipes.map((recipe) => (
            <RecipeCardSimple key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}
