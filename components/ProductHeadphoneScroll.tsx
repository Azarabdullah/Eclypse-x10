"use client";

import FogOverlay from "./FogOverlay";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const TOTAL_FRAMES = 240;

export default function ProductHeadphoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Load all images on mount
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      // Pad with leading zeros, e.g., 001, 010, 100
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/headphone/ezgif-frame-${frameNum}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const drawImageToCanvas = (canvas: HTMLCanvasElement, img: HTMLImageElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    
    // Set actual size in memory (scaled to account for extra pixel density)
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    // Normalize coordinate system to use css pixels
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const hRatio = window.innerWidth / img.width;
    const vRatio = window.innerHeight / img.height;
    const ratio = Math.min(hRatio, vRatio);

    const centerShift_x = (window.innerWidth - img.width * ratio) / 2;
    const centerShift_y = (window.innerHeight - img.height * ratio) / 2;

    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  };

  // Update canvas when scroll changes
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length !== TOTAL_FRAMES) return;
    
    const frameIndex = Math.min(
      Math.floor(latest * TOTAL_FRAMES),
      TOTAL_FRAMES - 1
    );

    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = images[frameIndex];
    if (!img || !img.complete) return;

    drawImageToCanvas(canvas, img);
  });

  // Initial draw once first image is loaded (in case no scroll happened yet)
  useEffect(() => {
    if (images.length > 0 && images[0].complete && canvasRef.current) {
      setTimeout(() => {
        if (scrollYProgress.get() === 0) {
          const canvas = canvasRef.current;
          const img = images[0];
          if (canvas && img && img.complete) {
            drawImageToCanvas(canvas, img);
          }
        }
      }, 100);
    }
  }, [images, imagesLoaded, scrollYProgress]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      const currentProgress = scrollYProgress.get();
      if (images.length === TOTAL_FRAMES) {
         const frameIndex = Math.min(Math.floor(currentProgress * TOTAL_FRAMES), TOTAL_FRAMES - 1);
         const canvas = canvasRef.current;
         if (!canvas) return;
         const img = images[frameIndex];
         if (!img || !img.complete) return;
         
         drawImageToCanvas(canvas, img);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[900vh] w-full">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="block w-full h-full object-contain"
        />
        
        {/* Volumetric Fog Layer */}
        <FogOverlay />

        {/* Loading Indicator */}
        {imagesLoaded < TOTAL_FRAMES && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50 transition-opacity duration-500">
            <div className="text-center">
              <div className="text-cyan-400 font-bold text-2xl mb-4 tracking-widest">CALIBRATING</div>
              <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(0,194,255,0.8)] transition-all duration-300"
                  style={{ width: `${(imagesLoaded / TOTAL_FRAMES) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
