import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const active = ({ isActive }) => isActive ? "text-white opacity-100" : "text-white opacity-80";

  return (
    <nav className="bg-gradient-to-r from-purple-700 to-pink-600 shadow-md fixed w-full z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-white text-2xl font-extrabold font-serif">
          SkillEdu
        </NavLink>
        <div className="flex space-x-6 items-center">
          <NavLink to="/about" className={active}>About</NavLink>
          <NavLink to="/contact" className={active}>Contact</NavLink>
          <NavLink to="/faq" className={active}>FAQ</NavLink>
          <NavLink to="/login" className={active}>Login</NavLink>
          <NavLink to="/register" className={active}>Register</NavLink>
        </div>
      </div>
    </nav>
  );
}
