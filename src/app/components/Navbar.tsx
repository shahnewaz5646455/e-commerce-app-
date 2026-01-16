import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import { TiShoppingCart } from "react-icons/ti";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";

const Navbar = () => {
  return (
    <div className="container h-20">
      {/* for mobile device */}
      <div className="flex md:hidden items-center justify-between h-full">
        <Link href={"/"}>
          <div className="text-2xl tracking-wide">LAMA</div>
        </Link>
        <Menu />
      </div>
      {/* for desktop device */}
      <div className="hidden md:flex h-full justify-between gap-8">
        {/* left side */}
        <div className="left w-1/3 flex items-center">
          {/* logo and website name */}
            <Link href={"/"} className="flex items-center gap-3">
              <TiShoppingCart size={26} color="purple"/>
              <div className="text-2xl tracking-wide">LAMA</div>
            </Link>
        </div>

        {/* right side */}
        <div className="right w-2/3 flex items-center gap-8 justify-between relative">
          <SearchBar/>
          <NavIcons/>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
