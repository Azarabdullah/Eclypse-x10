"use client";

import React from "react";
import { motion } from "framer-motion";

export default function FogOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden mix-blend-screen opacity-50">
      {/* Fog Layer 1 */}
      <motion.div
        animate={{
          x: ["-10%", "10%", "-5%", "-10%"],
          y: ["-10%", "5%", "-10%", "-10%"],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 25, ease: "linear", repeat: Infinity }}
        className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vh] bg-white/5 rounded-full blur-[120px]"
      />
      
      {/* Fog Layer 2 (Cyan Tint) */}
      <motion.div
        animate={{
          x: ["10%", "-10%", "5%", "10%"],
          y: ["10%", "-5%", "10%", "10%"],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
        className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vh] bg-cyan-500/10 rounded-full blur-[140px]"
      />
      
      {/* Fog Layer 3 */}
      <motion.div
        animate={{
          x: ["0%", "15%", "-15%", "0%"],
          y: ["0%", "-15%", "15%", "0%"],
          scale: [0.9, 1.1, 1, 0.9],
        }}
        transition={{ duration: 35, ease: "linear", repeat: Infinity }}
        className="absolute top-[20%] left-[20%] w-[60vw] h-[60vh] bg-white/5 rounded-full blur-[150px]"
      />
    </div>
  );
}
