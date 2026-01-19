import Link from "next/link";
import React from "react";
import Menu from "./Menu";
import { TiShoppingCart } from "react-icons/ti";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";

const linkLIst = [
  {
    label: "Home",
    link: "/",
  },
  {
    label: "Shop",
    link: "/",
  },
  {
    label: "Deal",
    link: "/",
  },
  {
    label: "Contact",
    link: "/",
  },
  {
    label: "Cart",
    link: "/",
  },
];

const Navbar = () => {
  return (
    <div className="container h-20">
      {/* for mobile device */}
      <div className="flex md:hidden items-center justify-between h-full px-4">
        <Link href={"/"}>
          <div className="text-2xl tracking-wide  text-purple-700">LAMA</div>
        </Link>
        <Menu />
      </div>
      
      {/* for desktop device */}
      <div className="hidden md:flex h-full items-center justify-between gap-8 px-6">
        {/* left side */}
        <div className="left flex items-center gap-12">
          {/* logo and website name */}
          <Link href={"/"} className="flex items-center gap-3 group">
            <TiShoppingCart 
              size={28} 
              className="text-purple-600 transition-transform group-hover:scale-110" 
            />
            <div className="text-2xl tracking-wide  text-gray-800">LAMA</div>
          </Link>
          
          {/* Navigation links */}
          <ul className="hidden xl:flex gap-6">
            {linkLIst.map((item, idx) => (
              <li key={idx}>
                <Link 
                  href={item.link} 
                  className="text-gray-600 hover:text-purple-600 transition-colors duration-200 font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* right side */}
        <div className="right flex items-center gap-8  relative">
          <div className="w-100">
            <SearchBar/>
          </div>
          <div className="shrink-0">
            <NavIcons/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;