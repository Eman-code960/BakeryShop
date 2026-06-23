"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProductCard({ product, addToCart }) {
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart(product);   // add product
    router.push("/Cart"); // redirect to cart page
  };

  return (
    <div className="relative bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">

      <Link href={`/Shop/${product.id}`}>
        <div>
          {product.onSale && (
            <div className="absolute top-4 left-4 z-10 bg-cyan-400 text-white px-4 py-2 rounded-full text-sm font-medium">
              Sale
            </div>
          )}

          <div className="relative h-64 bg-gray-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">{product.name}</h3>

            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="text-gray-400 line-through text-sm">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="text-2xl font-bold">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </Link>

      <button
        onClick={handleAddToCart}
        className="w-full bg-pink-300 hover:bg-pink-400 text-white py-3 rounded-full transition"
      >
        Add to cart
      </button>

    </div>
  );
}
