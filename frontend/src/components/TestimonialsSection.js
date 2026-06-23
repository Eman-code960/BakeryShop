"use client";
import React from "react";

function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "Eman Jamshed",
      role: "Loyal Customer",
      image: "/eman.jpg",
      message:
        "I ordered a custom cake for my daughter's birthday, and it was absolutely stunning! Not only did it look amazing, but it tasted incredible too. Everyone at the party couldn’t stop raving about it.",
    },
    {
      id: 2,
      name: "Faiza Mushtaq",
      role: "Loyal Customer",
      image: "/faiza.jpg",
      message:
        "I stop by this bakery almost every morning for a croissant and coffee. The quality is unmatched, and the staff are extremely friendly. It’s the best way to start my day!",
    },
    {
      id: 3,
      name: "Shaheer Ahmed",
      role: "Loyal Customer",
      image: "/shaheer.jpg",
      message:
        "I needed a cake last minute. They customized a beautiful design and delivered it within hours. One of the best cakes we’ve ever had. Highly recommend!",
    },
  ];

  return (
    <div className="w-full py-20">
      <h1 className="text-center text-5xl font-serif text-gray-700 mb-16">
        People Love Our Goodies
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-10/12 mx-auto">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="shadow-xl rounded-xl border p-10 flex flex-col items-center text-center"
          >
            <img
              src={t.image}
              className="w-32 h-32 rounded-full object-cover mb-6"
            />

            <p className="text-gray-600 text-lg">{t.message}</p>

            <h2 className="text-2xl mt-6 font-semibold">{t.name}</h2>
            <p className="text-gray-500">{t.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TestimonialsSection;
