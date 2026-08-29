"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { activities } from "@/data/activities";
import { ChevronLeft, ChevronRight } from "lucide-react";

const images = activities.map((a) => ({ url: a.image, title: a.title, category: a.category, date: a.date }));

export default function ThreeDCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % images.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + images.length) % images.length);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(handleNext, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full py-12 relative flex flex-col items-center justify-center overflow-hidden h-[650px]">
      
      <div className="relative w-full max-w-6xl mx-auto flex items-center justify-center h-[450px] perspective-[1200px]">
        <AnimatePresence mode="popLayout">
          {images.map((img, index) => {
            // Determine relative position to active index
            const distance = index - activeIndex;
            // Handle wrapping for smooth infinite feel
            let normalizedDistance = distance;
            if (distance > images.length / 2) normalizedDistance -= images.length;
            if (distance < -images.length / 2) normalizedDistance += images.length;

            const isActive = normalizedDistance === 0;
            const isLeft = normalizedDistance < 0;
            
            // Limit how many cards are visible
            if (Math.abs(normalizedDistance) > 2) return null;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, x: isLeft ? -100 : 100 }}
                animate={{ 
                  opacity: isActive ? 1 : 1 - Math.abs(normalizedDistance) * 0.3,
                  scale: isActive ? 1 : 0.85 - Math.abs(normalizedDistance) * 0.1,
                  x: normalizedDistance * (isMobile ? 80 : 250),
                  zIndex: 50 - Math.abs(normalizedDistance),
                  rotateY: normalizedDistance * -15 // Creates the 3D coverflow effect
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                className="absolute w-[80vw] sm:w-[500px] md:w-[600px] aspect-[4/3] md:aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white cursor-pointer"
                onClick={() => setActiveIndex(index)}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                
                {/* Gradient overlay for text */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-10 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                  <span className="inline-block self-start text-xs font-bold text-primary bg-white/90 backdrop-blur-md px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                    {img.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-1 shadow-black/50 drop-shadow-md">
                    {img.title}
                  </h3>
                  <p className="text-white/80 font-medium">Morocco · {img.date}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mt-8 z-20">
        <button 
          onClick={handlePrev}
          className="w-12 h-12 rounded-full bg-white border border-border shadow-sm flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/50 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                idx === activeIndex ? "bg-primary w-8" : "bg-primary/20 hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
        <button 
          onClick={handleNext}
          className="w-12 h-12 rounded-full bg-white border border-border shadow-sm flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary/50 transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      
    </div>
  );
}
