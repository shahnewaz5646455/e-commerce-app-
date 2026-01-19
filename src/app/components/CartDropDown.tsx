import Image from "next/image";
import React from "react";

export default function CartDropDown({ className = "" }) {
  return (
    <div className={`${className} w-full max-w-80 shadow-2xl z-20 p-3 rounded-lg bg-white`}>
      <h3 className="text-lg font-semibold mb-4">Shopping Cart</h3>
      <div className="flex gap-2">
        {/* right side */}
        <div className="w-full h-full min-h-[100px] max-w-[100px] relative">
          <Image src={"/sofa.jpg"} alt="cart img" fill objectFit="cover" />
        </div>
        {/* left side */}
        <div className="w-full grid">
          <div className="flex justify-between">
            <h3 className="flex flex-col font-semibold">
              Digital Incense <span className="font-normal text-sm text-gray-600">available</span>
            </h3>
            <span className="font-semibold">$40.5</span>
          </div>
          <div className="flex justify-between items-center ">
            <span className="text-gray-600">Qty 1</span>
            <span className="text-blue-500 cursor-pointer">Remove</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between ">
            <h3 className="font-semibold">Subtotal</h3>
            <span className="font-semibold">$40.5</span>
          </div>
          <p className="text-sm text-gray-600 font-semibold">Shipping and texes calculated at checkout.</p>
        </div>
        <div className="flex items-center justify-between">
            <button className="py-2 px-3 text-sm border rounded-sm cursor-pointer">View Cart</button>
            <button className="py-2 px-3 text-sm text-white border border-black bg-black rounded-sm cursor-pointer">Check Out</button>
        </div>
      </div>
    </div>
  );
}
