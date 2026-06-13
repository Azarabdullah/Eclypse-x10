import React from "react";
import { Headphones } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-md border-b border-white/5 -z-10" />
      
      <div className="flex items-center gap-2 group cursor-pointer">
        <Headphones className="w-6 h-6 text-white group-hover:text-cyan-400 transition-colors duration-300 drop-shadow-[0_0_8px_rgba(0,194,255,0.4)]" />
        <span className="font-bold text-xl tracking-wider text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] group-hover:text-cyan-400 group-hover:drop-shadow-[0_0_12px_rgba(0,194,255,0.8)] transition-all duration-300">
          ECLYPSE X10
        </span>
      </div>

      <button className="px-6 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-sm tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(0,194,255,0.4)] hover:shadow-[0_0_25px_rgba(0,194,255,0.6)]">
        Buy Now
      </button>
    </nav>
  );
}
