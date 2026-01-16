"use client";
import Image from "next/image";
import React, { useState } from "react";
import CartDropDown from "./CartDropDown";

export default function NavIcons() {
  const [openCart, setOpenCart] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Image
        src={"/profile.png"}
        width={22}
        height={22}
        alt="profile img"
        className="cursor-pointer"
      />
      <Image
        src={"/notification.png"}
        width={22}
        height={22}
        alt="profile img"
        className="cursor-pointer"
      />
      <div className="">
        <div onClick={()=>setOpenCart((prev)=>!prev)} className="relative">
          <Image
            src={"/cart.png"}
            width={22}
            height={22}
            alt="profile img"
            className="cursor-pointer"
          />
          <div className="absolute -top-2 flex h-4 -right-2 w-4 items-center justify-center rounded-full bg-purple-200 p-1">
            <span className="text-xs text-white">2</span>
          </div>
        </div>
        {openCart && <CartDropDown className="absolute  right-0 top-[65px]"/>}
      </div>
    </div>
  );
}
