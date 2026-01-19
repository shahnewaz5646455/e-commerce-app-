"use client";
import Link from "next/link";
import React, { useState } from "react";
import { TbMenu2 } from "react-icons/tb";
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
    label: "Logout",
    link: "/",
  },
  {
    label: "Cart",
    link: "/",
  },
  {
    label: "Login",
    link: "/",
  },
];
export default function Menu() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen((prev) => {
      return !prev;
    });
  };

  return (
    <div className="">
      <TbMenu2 size={28} onClick={handleOpen} />
      {open && (
        <Links
          className="absolute z-40  top-20 left-0 w-full h-[calc(100vh-80px)]"
          open={open}
        />
      )}
    </div>
  );
}

export const Links = ({
  className = "",
  open,
}: {
  open: boolean;
  className?: string;
}) => {
  return (
    <div
      className={`
        flex flex-col items-center
        bg-gray-950 text-white
        transition-all duration-300 ease-in-out
        ${className}
        ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }
      `}
    >
      {linkLIst.map((item, idx) => (
        <Link
          key={idx}
          href={item.link}
          className="px-2 py-3 text-xl w-full text-center hover:bg-gray-800 transition"
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
};
