import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="backdrop-blur-sm bg-black/30 border-b border-white/6">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#ff2d95] to-[#00f7ff] shadow-lg text-black font-bold">TK</div>
          <Link to="/" className="text-white text-xl font-semibold tracking-wide">TaskKart</Link>
        </div>
        <nav className="space-x-6 text-gray-200">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/create" className="hover:text-white">Create</Link>
        </nav>
      </div>
    </motion.header>
);
}
