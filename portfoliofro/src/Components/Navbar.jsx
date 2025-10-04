import React from "react";
import { NavLink } from "react-router-dom";
import logo from "/src/assets/icon.png"; // import your image

function Navbar() {
  return (
    <nav className="flex justify-between items-center border border-gray-500 h-16 w-full bg-gray-500 px-6">

      <div className="flex items-center">
       <NavLink to="/"><img src={logo} alt="Logo" className="h-12 w-12 rounded-full" /></NavLink>
        <NavLink to="/"><span className="text-white font-bold text-lg ml-2">MyPortfolio</span></NavLink>
      </div>

      <div className="flex space-x-6">
        <NavLink to="/home" className="text-white border border-1 rounded-2xl bg-blue-800 text-center h-8 w-15 hover:scale-105">Home</NavLink>
        <NavLink to="/about" className="text-white border border-1 rounded-2xl bg-blue-800 text-center h-8 w-15 hover:scale-105">About</NavLink>
        <NavLink to="/skill" className="text-white border border-1 rounded-2xl bg-blue-800 text-center h-8 w-15 hover:scale-105">Skills</NavLink>
        <NavLink to="/project" className="text-white border border-1 rounded-2xl bg-blue-800 text-center h-8 w-18 hover:scale-105">Projects</NavLink>
        <NavLink to="/contact" className="text-white border border-1 rounded-2xl bg-blue-800 text-center h-8 w-18 hover:scale-105">Contact</NavLink>
        </div>
      </nav>
    
  );
}

export default Navbar;
