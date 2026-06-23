"use client";
import Image from "next/image";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/CartContext";


export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = cartItems.length > 0 ? 5.00 : 0;
  const total = subtotal + shipping;

  return (
    <>
      <Navbar />

      {/* Header */}
      <div className="w-full bg-pink-100 py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <p className="text-center text-sm md:text-base text-gray-600 mb-2">Home / Cart</p>
          <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-serif font-semibold">Shopping Cart</h1>
        </div>
      </div>

      {/* Cart Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12 lg:py-16">
        {cartItems.length === 0 ? (
          <div className="text-center py-12 md:py-16">
            <p className="text-xl md:text-2xl text-gray-600 mb-6 md:mb-8">Your cart is empty</p>
            <a href="/Shop" className="inline-block bg-pink-400 hover:bg-pink-500 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full text-base md:text-lg transition">
              Continue Shopping
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg shadow p-4 md:p-6">
                    <div className="flex gap-4 md:gap-6">
                      <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-gray-100 rounded">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover rounded"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2 truncate">{item.name}</h3>
                        <p className="text-xl md:text-2xl font-bold text-pink-500 mb-3 md:mb-4">
                          ${item.price.toFixed(2)}
                        </p>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4">
                          <div className="flex items-center border border-gray-300 rounded">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="px-2.5 md:px-3 py-1 hover:bg-gray-100 text-lg"
                            >
                              -
                            </button>
                            <span className="px-3 md:px-4 py-1 border-x border-gray-300 min-w-[40px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="px-2.5 md:px-3 py-1 hover:bg-gray-100 text-lg"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-sm md:text-base text-red-500 hover:text-red-600 font-medium"
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      <div className="text-right hidden sm:block">
                        <p className="text-lg md:text-xl font-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>

                    {/* Mobile Total */}
                    <div className="sm:hidden mt-3 pt-3 border-t text-right">
                      <p className="text-lg font-bold">
                        Total: ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-5 md:p-6 lg:sticky lg:top-24">
                <h2 className="text-xl md:text-2xl font-serif font-semibold mb-5 md:mb-6">Order Summary</h2>

                <div className="space-y-3 md:space-y-4 mb-5 md:mb-6">
                  <div className="flex justify-between text-sm md:text-base">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm md:text-base">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-semibold">${shipping.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-3 md:pt-4 flex justify-between text-lg md:text-xl">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-pink-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                import Link from "next/link";

                
                  <button className="w-full bg-pink-400 hover:bg-pink-500 text-white py-2.5 md:py-3 rounded-full text-base md:text-lg font-medium transition mb-3 md:mb-4">
                    Proceed to Checkout
                  </button>
                


                <a href="/Shop" className="block text-center text-sm md:text-base text-pink-400 hover:text-pink-500">
                  Continue Shopping
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
