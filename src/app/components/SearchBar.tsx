import React from "react";
import { IoSearch } from "react-icons/io5";
export default function SearchBar() {
  return (
    <form action="" className="flex items-center gap-0.5 p-2 bg-gray-100 rounded-sm flex-1">
      <input
        type="text"
        name="search"
        placeholder="Search"
        className="placeholder:font-normal placeholder:text-gray-400 outline-none w-full"
      />
      <button className="cursor-pointer">
        <IoSearch size={18}/>
      </button>
    </form>
  );
}
