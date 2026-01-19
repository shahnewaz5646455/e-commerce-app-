import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function CategoryList() {
  return (
    <div className="px-4 overflow-x-scroll  no-scrollbar">
      <div className="flex gap-4 lg:gap-8">
        {Array.from({ length: 18 }).map((_,idx) => {
          return (
            <Link
            key={idx}
              href={"/"}
              className="shrink-0 w-full sm:w-1/2 lg:w-1/4 xl:w-1/6 space-y-2"
            >
              <div className="relative w-full h-96">
                <Image
                  src={
                    "https://images.pexels.com/photos/3900000/pexels-photo-3900000.jpeg"
                  }
                  alt="img"
                  fill
                  sizes="(min-width: 1280px) 20vw,
                       (min-width: 1024px) 25vw,
                       (min-width: 768px) 40vw,
                       80vw"
                  objectFit="cover"
                />
              </div>
              <h2 className="text-lg font-semibold">Technology</h2>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
