"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";

export default function ProductDetailPage() {
  const params = useParams();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find((p) => p.id === parseInt(params.id));

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <>
      <Navbar />
      
      {/* Breadcrumb */}
      <div className="w-full bg-pink-100 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-600">
            Home / {product.category} / {product.name}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="relative">
            {product.onSale && (
              <div className="absolute z-10 top-4 left-4 bg-cyan-400 text-white px-4 py-2 rounded-full text-sm font-medium">
                Sale
              </div>
            )}
            <div className="relative h-[500px] bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-serif font-semibold mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-3 mb-6">
              <span className="text-gray-400 line-through text-xl">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="text-4xl font-bold text-pink-500">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-8">
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-20 border border-gray-300 rounded px-4 py-3 text-center"
              />
              <button className="flex-1 bg-pink-300 hover:bg-pink-400 text-white py-3 rounded-full text-lg font-medium transition">
                ADD TO CART
              </button>
            </div>

            <p className="text-gray-600">
              <span className="font-medium">Category:</span> {product.category}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
