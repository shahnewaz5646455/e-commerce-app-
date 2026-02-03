import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function CategoryList() {
  return (


  <div className="flex gap-4 lg:gap-8 
   overflow-x-scroll px-4 no-scrollbar">
    {Array.from({ length: 18 }).map((_, idx) => (
      <Link
        key={idx}
        href="/"
       className="shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6 space-y-2"
      >
        <div className="relative w-full h-96">
          <Image
            src="https://images.pexels.com/photos/3900000/pexels-photo-3900000.jpeg"
            alt="img"
            fill
            sizes="300px"
            className="object-cover"
          />
        </div>
        <h2 className="text-lg font-semibold">Technology</h2>
      </Link>
    ))}
  </div>


  );
}
