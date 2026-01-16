import Link from "next/link";
import React from "react";
import Menu from "./Menu";

const Navbar = () => {
  return (
    <div className="relative w-full">

    <div className="container shadow-lg h-20">
      <div className="flex items-center justify-between h-full">
        <Link href={"/"}>
          <div className="text-2xl tracking-wide">LAMA</div>
        </Link>
        <Menu />
      </div>
    </div>
    </div>
  );
};

export default Navbar;
