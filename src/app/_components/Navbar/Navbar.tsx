"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowDown } from "lucide-react"; // ضفنا ArrowDown للزرار

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "About Me", href: "#about" },
  { label: "My Work", href: "#showcase" },
  { label: "Skills", href: "#skills" },
  { label: "Contact Me", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#030712]/80 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center relative">
        {/* 1. الـ Logo على الشمال */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-shrink-0"
        >
          <Link
            href="/"
            className="text-2xl font-black tracking-tighter text-white"
          >
            ME<span className="text-blue-500">.</span>
          </Link>
        </motion.div>

        {/* 2. اللينكات في النص بالظبط (Desktop) */}
        <div className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 space-x-8">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={link.href}
                className="text-[15px] font-medium text-gray-400 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 3. زرار الـ Resume على اليمين (Desktop) */}
        <div className="hidden md:block">
          <motion.a
            href="/Mohamed_Eltonbary_Frontend_Developer.top.pdf" // اسم الملف الصح بـ .pdf واحدة
            target="_blank"
            rel="noopener noreferrer" // حماية أمنية ضرورية مع target="_blank"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="group flex items-center gap-2 border border-white/20 hover:border-white/40 text-white px-5 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/5 cursor-pointer"
          >
            <span>Resume</span>
            <ArrowDown
              size={16}
              className="group-hover:translate-y-1 transition-transform duration-300"
            />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-[#030712] border-b border-white/10 absolute w-full left-0"
          >
            <div className="px-8 py-10 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-2xl font-bold text-gray-300 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button className="flex items-center justify-between w-full border border-white/20 p-4 rounded-xl text-white">
                Resume <ArrowDown size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
