"use client";

import React from "react";
import { motion } from "framer-motion";

const SECTIONS = [
  {
    id: 1,
    left: "Silence begins.",
    right: "A precision-engineered form enters a controlled state of transformation."
  },
  {
    id: 2,
    left: "Compression.",
    right: "Acoustic energy builds. Structure prepares to deconstruct."
  },
  {
    id: 3,
    left: "Break the form.",
    right: "Every component begins to separate with engineered precision."
  },
  {
    id: 4,
    left: "Deconstruction.",
    right: "The anatomy of sound is revealed in floating silence."
  },
  {
    id: 5,
    left: "Built for precision.",
    right: "Drivers. Earcups. Frame. Every element designed for control."
  },
  {
    id: 6,
    left: "Own the silence.",
    right: "ECLYPSE X10 — Sound redefined through structure."
  },
  {
    id: 7,
    left: "Built from precision.",
    right: "Every material is selected for acoustic purity, durability, and silent performance."
  },
  {
    id: 8,
    left: "Hear what others miss.",
    right: "Adaptive noise isolation. Spatial depth. Pure engineered silence in motion."
  },
  {
    id: 9,
    left: "ECLYPSE X10",
    right: "Not just headphones — a controlled audio system built for silence and power."
  }
];

export default function ProductTextOverlays() {
  return (
    <div className="absolute top-0 left-0 w-full h-[900vh] z-10 pointer-events-none">
      {SECTIONS.map((section, index) => (
        <div 
          key={section.id} 
          className="h-screen w-full flex items-center justify-center px-6 md:px-24"
        >
          <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              viewport={{ amount: 0.5, margin: "-100px 0px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center"
            >
              <div className="p-8 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
                  {section.left}
                </h2>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              viewport={{ amount: 0.5, margin: "-100px 0px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="flex items-center"
            >
              <div className="p-8 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                <p className="text-lg md:text-xl lg:text-2xl text-white/80 leading-relaxed font-light">
                  {section.right}
                </p>
              </div>
            </motion.div>
            
          </div>
        </div>
      ))}
    </div>
  );
}
