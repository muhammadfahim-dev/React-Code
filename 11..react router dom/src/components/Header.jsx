import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const activeClass = "text-blue-500 font-semibold border-b-2 border-blue-500";
  const normalClass = "text-gray-700 hover:text-blue-400";

  return (
    <header className="bg-white shadow-md py-4">
      <nav className="container mx-auto flex justify-between items-center px-6">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          MyWebsite
        </Link>
        <div className="flex gap-6">
          <NavLink to="/" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? activeClass : normalClass)}>
            Contact
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Header;
