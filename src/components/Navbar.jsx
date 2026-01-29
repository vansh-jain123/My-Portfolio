import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar({ toggleTheme, theme }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center px-6 md:px-10 py-6 shadow-sm sticky top-0 z-50 bg-[#020a1e] dark:text-white"
      >
        {/* Logo */}
        <h1 className="text-2xl font-bold">Portfolio</h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          {["home", "about", "skills", "projects", "contact"].map((item, i) => (
            <a
              key={i}
              href={`#${item}`}
              className="hover:text-blue-400 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </motion.header>

      {/* MOBILE MENU DROPDOWN */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-[#020a1e] dark:text-white px-6 py-4 space-y-4 shadow-lg"
        >
          {["home", "about", "services", "work", "contact"].map((item, i) => (
            <a
              key={i}
              href={`#${item}`}
              onClick={() => setOpen(false)}
              className="block text-lg hover:text-blue-400 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </motion.div>
      )}
    </>
  );
}
