import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

const MotionLink = motion(Link);

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">
      
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4 text-white">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          DEV<span className="text-indigo-400">.Turab</span>
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm">
          {navLinks.map((item, i) => (
            <MotionLink
              key={i}
              to={item.to}
              whileHover={{ y: -2, color: "#a78bfa" }}
              className="transition"
            >
              {item.label}
            </MotionLink>
          ))}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-black/80 border-t border-white/10"
          >
            <div className="flex flex-col px-6 py-4 gap-4 text-white">
              {navLinks.map((item, i) => (
                <MotionLink
                  key={i}
                  to={item.to}
                  whileTap={{ scale: 0.95 }}
                  className="py-2 border-b border-white/10"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </MotionLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}