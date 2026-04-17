import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import assets from "../assets/assets";

const Navbar = ({ scrollToSection, refs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { heroRef, servicesRef, workRef, contactRef } = refs;

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleClick = (ref) => {
    scrollToSection(ref);
    setIsOpen(false);
  };

  const navLink =
    "relative cursor-pointer hover:text-gray-600 transition-colors " +
    "before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] " +
    "before:bg-purple-500 before:transition-all hover:before:w-full";

  return (
    <nav className="bg-white shadow-sm h-[70px] flex items-center justify-between px-6 md:px-12 sticky top-0 z-50">
      
      {/* logo */}
      <div
        className="flex items-center h-full cursor-pointer"
        onClick={() => scrollToSection(heroRef)} // Scroll to Home on logo click
      >
        <img
          src={assets.logo}
          alt="logo"
          className="h-[60%] object-contain"
        />
      </div>

      {/* desktop links */}
      <ul className="hidden md:flex space-x-10 font-medium text-gray-800">
        <li className={navLink} onClick={() => scrollToSection(heroRef)}>Home</li>
        <li className={navLink} onClick={() => scrollToSection(servicesRef)}>Services</li>
        <li className={navLink} onClick={() => scrollToSection(workRef)}>Our Work</li>
        <li className={navLink} onClick={() => scrollToSection(contactRef)}>Contact</li>
      </ul>

      
      <div className="flex items-center space-x-4">
        
        <button
          onClick={() => scrollToSection(contactRef)}
          className="px-5 py-2 rounded-full bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium hover:opacity-90 transition"
        >
          Connect →
        </button>

         
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-full hover:bg-gray-100 transition"
        >
          {isOpen ? <FaTimes className="text-gray-800" /> : <FaBars className="text-gray-800" />}
        </button>
      </div>

      {/* mobile menu */}
      {isOpen && (
        <ul className="absolute top-[70px] left-0 w-full bg-white shadow-md flex flex-col items-center gap-4 py-4 md:hidden font-medium text-gray-800">
          <li className={navLink} onClick={() => handleClick(heroRef)}>Home</li>
          <li className={navLink} onClick={() => handleClick(servicesRef)}>Services</li>
          <li className={navLink} onClick={() => handleClick(workRef)}>Our Work</li>
          <li className={navLink} onClick={() => handleClick(contactRef)}>Contact</li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;