"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const slides = [
  {
    id: 1,
    title: "Summer Sale Collections",
    description: "Sale! Up to 50% off!",
    img: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "/",
    bg: "bg-gradient-to-r from-yellow-50 to-pink-50",
  },
  {
    id: 2,
    title: "Winter Sale Collections",
    description: "Sale! Up to 50% off!",
    img: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "/",
    bg: "bg-gradient-to-r from-pink-50 to-blue-50",
  },
  {
    id: 3,
    title: "Spring Sale Collections",
    description: "Sale! Up to 50% off!",
    img: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800",
    url: "/",
    bg: "bg-gradient-to-r from-blue-50 to-yellow-50",
  },
];

export default function Slider() {
  const [current, setCurrent] = useState(0);
  return (
    <div className="h-[calc(100vh-80px)] overflow-hidden">
      <div
        className={`h-full  transition-all ease-in-out duration-1000 flex w-max`}
        style={{ transform: `translateX(-${current * 100}vw)` }}
      >
        {slides.map((item, idx) => {
          return (
            <div
              key={idx}
              className={`${item.bg} w-screen h-full lg:flex-row flex flex-col gap-16 xl:flex-row`}
            >
              {/* text container */}
              <div className="flex flex-col items-center justify-center text-center gap-8 h-1/2 lg:w-1/2 lg:h-full">
                <h2 className="text-xl lg:2xl 2xl:text-4xl">
                  {item.description}
                </h2>
                <h1 className="text-5xl font-semibold lg:text-6xl 2xl:text-8xl">
                  {item.title}
                </h1>
                <Link href={"/"}>
                  <button className="px-4 bg-black py-3 text-white border border-black rounded-md hover:bg-white hover:text-black">
                    Shop Now
                  </button>
                </Link>
              </div>

              {/* image container  */}
              <div className="h-1/2 relative lg:w-1/2 lg:h-full">
                <Image
                  src={item.img}
                  alt="image"
                  fill
                  sizes="100%"
                  objectFit="cover"
                  className="object-top"
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-8 flex gap-4">
        {slides.map((slide, index) => (
          <div
            className={`w-3 h-3  rounded-full ring-1 ring-gray-600 cursor-pointer flex items-center justify-center ${
              current === index ? "scale-150" : ""
            }`}
            key={slide.id}
            onClick={() => setCurrent(index)}
          >
            {current === index && (
              <div className="w-[6px] h-[6px] bg-gray-600 rounded-full"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
