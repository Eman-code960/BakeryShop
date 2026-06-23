"use client";
import { useState } from "react";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("orders");

  return (
    <>
      <Navbar />
      
      {/* Header */}
      <div className="w-full bg-pink-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-600 mb-2">Home / Account</p>
          <h1 className="text-center text-5xl font-serif font-semibold">My Account</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full text-left px-4 py-3 rounded transition ${
                    activeTab === "orders" ? "bg-pink-100 text-pink-500" : "hover:bg-gray-100"
                  }`}
                >
                  Orders
                </button>
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`w-full text-left px-4 py-3 rounded transition ${
                    activeTab === "profile" ? "bg-pink-100 text-pink-500" : "hover:bg-gray-100"
                  }`}
                >
                  Profile
                </button>
                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`w-full text-left px-4 py-3 rounded transition ${
                    activeTab === "addresses" ? "bg-pink-100 text-pink-500" : "hover:bg-gray-100"
                  }`}
                >
                  Addresses
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-lg shadow p-8">
              {activeTab === "orders" && (
                <div>
                  <h2 className="text-3xl font-serif font-semibold mb-6">My Orders</h2>
                  <p className="text-gray-600">You haven't placed any orders yet.</p>
                </div>
              )}

              {activeTab === "profile" && (
                <div>
                  <h2 className="text-3xl font-serif font-semibold mb-6">Profile Information</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          className="w-full border border-gray-300 rounded-lg px-4 py-3"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3"
                        placeholder="john@example.com"
                      />
                    </div>
                    <button className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-3 rounded-full transition">
                      Save Changes
                    </button>
                  </form>
                </div>
              )}

              {activeTab === "addresses" && (
                <div>
                  <h2 className="text-3xl font-serif font-semibold mb-6">Saved Addresses</h2>
                  <p className="text-gray-600 mb-6">No saved addresses yet.</p>
                  <button className="bg-pink-400 hover:bg-pink-500 text-white px-8 py-3 rounded-full transition">
                    Add New Address
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
