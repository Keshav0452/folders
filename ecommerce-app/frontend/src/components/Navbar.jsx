import React from "react";
import { assets } from "../assets/frontend_assets/assets.js";
import  {NavLink}  from "react-router-dom";

function Navbar() {
  return (
    <div className="flex items-center justify-between py-5 font-medium">
      <img src={assets.logo} alt="logo" className="w-30" />
      <ul className="hidden sm:flex gap-5 text-sm  text-gray-600">
        <NavLink to='/' className="flex flex-col items-center gap-1">
          <p>HOME</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-600 hidden" />
        </NavLink>

        <NavLink to='/collection' className="flex flex-col items-center gap-1">
          <p>COLLECTION</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-600 hidden" />
        </NavLink>

        <NavLink to='/about' className="flex flex-col items-center gap-1">
          <p>ABOUT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-600 hidden" />
        </NavLink>

        <NavLink to='/contact' className="flex flex-col items-center gap-1">
          <p>CONTACT</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-600 hidden" />
        </NavLink> 
      </ul>

      <div className="flex gap-5 items-center">
        <img src={assets.search_icon} alt="searchicon" className="w-5" />
        <div className="group relative">
            <img src={assets.profile_icon} alt="" className="w-5" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
