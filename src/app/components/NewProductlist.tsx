import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function NewProductlist() {
  return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {Array.from({ length: 4 }).map((item, idx) => {
        return (
          <Link key={idx} href={"/"} className=" space-y-3">
            <div className="relative w-full h-80 ">
              <Image
                src={
                  "https://images.pexels.com/photos/11757209/pexels-photo-11757209.jpeg"
                }
                alt="img"
                fill
                sizes="25vw"
                objectFit="cover"
                className="object-right rounded-lg absolute z-10 hover:opacity-0 transition-all duration-200 ease-in-out"
              />
              <Image
                src={
                  "https://images.pexels.com/photos/12538691/pexels-photo-12538691.jpeg"
                }
                alt="img"
                fill
                sizes="25vw"
                objectFit="cover"
                className="object-top rounded-lg absolute"
              />
            </div>

            <div className="space-y-3">
              <div
                className="flex items-center
           justify-between"
              >
                <h2 className="text-xl font-semibold">White Shirt</h2>
                <h2 className="text-xl font-semibold">$120</h2>
              </div>
              <p className="text-gray-500 font-medium">High quality Cotton</p>

              <button className="py-1 px-2 text-base rounded-xl text-pink-600 border border-pink-600 cursor-pointer">
                Add to Cart
              </button>
            </div>
          </Link>
        );
      })}
    </div>
  )
}
