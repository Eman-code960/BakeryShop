"use client";
import Image from "next/image";
import Link from "next/link";

export default function RecipeCardSimple({ recipe }) {
  return (
    <Link href={`/Recipes/${recipe.id}`}>
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <div className="relative h-64 bg-gray-100">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-semibold mb-2">{recipe.title}</h3>
          <p className="text-gray-500 text-sm mb-3">{recipe.date}</p>
          <p className="text-gray-700 mb-4 line-clamp-3">{recipe.excerpt}</p>
          <span className="text-pink-400 hover:text-pink-500 font-medium">
            Continue reading »
          </span>
        </div>
      </div>
    </Link>
  );
}
