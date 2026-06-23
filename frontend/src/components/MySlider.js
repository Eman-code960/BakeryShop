"use client"
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";

// import "./styles.css";
export default function MySlider() {
  return (
    <div className="bg-amber-300 h-[500px]">
      <Swiper className="mySwiper bg-blue-300 h-[500px]">
        <SwiperSlide className="bg-amber-200 bg-[url('/dp.jpg')] bg-cover bg-center bg-no-repeat h-[500px]">Hello Brothers!</SwiperSlide>
        <SwiperSlide className="bg-amber-200 bg-[url('/17_Real-girl-pic-dp.jpg')] bg-cover bg-center bg-no-repeat h-[500px]">Hello Bilal Jan!</SwiperSlide>
        
      </Swiper>
    </div>  
  );
}

