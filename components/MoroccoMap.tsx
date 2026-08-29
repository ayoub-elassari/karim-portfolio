"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { locations } from "@/data/locations";
import { MapPin } from "lucide-react";

export default function MoroccoMap() {
  const [activeLoc, setActiveLoc] = useState<string | null>(null);

  return (
    <section className="py-24 bg-foreground relative overflow-hidden">
      
      {/* Background styling */}
      <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
        
        <div className="flex-1 z-10 md:pr-12">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-background mb-6">Where I've Volunteered</h2>
          <p className="text-background/70 text-lg leading-relaxed mb-8">
            My journey spans across multiple cities in Morocco, engaging with local communities and contributing to impactful initiatives from the coast to the mountains.
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {locations.map(loc => (
              <button 
                key={loc.id}
                onMouseEnter={() => setActiveLoc(loc.id)}
                onMouseLeave={() => setActiveLoc(null)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  activeLoc === loc.id 
                    ? "border-primary bg-primary/10" 
                    : "border-background/10 hover:border-background/30"
                }`}
              >
                <div className="font-heading font-bold text-background mb-1">{loc.name}</div>
                <div className="text-sm text-primary">{loc.activitiesCount} Activities</div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 w-full relative min-h-[500px] md:min-h-[600px] flex items-center justify-center">
          
          {/* Stylized Map Container */}
          <div className="relative w-full max-w-[400px] aspect-[3/4]">
            
            {/* Abstract Morocco Map SVG Placeholder */}
            <svg viewBox="0 0 100 120" className="w-full h-full text-background/5 drop-shadow-2xl">
              <path 
                fill="currentColor" 
                d="M30 0 C40 10, 60 5, 80 15 C90 20, 95 35, 90 50 C80 70, 70 90, 50 110 C30 120, 10 110, 5 90 C0 70, 10 50, 15 30 C20 10, 25 5, 30 0 Z"
              />
              <path 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="0.5" 
                fill="none" 
                d="M30 0 C40 10, 60 5, 80 15 C90 20, 95 35, 90 50 C80 70, 70 90, 50 110 C30 120, 10 110, 5 90 C0 70, 10 50, 15 30 C20 10, 25 5, 30 0 Z"
              />
            </svg>

            {/* Pins */}
            {locations.map((loc) => (
              <div 
                key={loc.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ top: `${loc.coordinates.y}%`, left: `${loc.coordinates.x}%` }}
              >
                <div 
                  className={`relative cursor-pointer transition-transform duration-300 ${activeLoc === loc.id ? 'scale-125 z-20' : 'scale-100 z-10'}`}
                  onMouseEnter={() => setActiveLoc(loc.id)}
                  onMouseLeave={() => setActiveLoc(null)}
                >
                  <div className={`w-4 h-4 rounded-full ${activeLoc === loc.id ? 'bg-accent' : 'bg-primary'} shadow-[0_0_15px_rgba(45,90,76,0.5)]`} />
                  
                  {/* Pulse effect */}
                  {activeLoc === loc.id && (
                    <motion.div 
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 3, opacity: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-accent -z-10"
                    />
                  )}
                  
                  <AnimatePresence>
                    {activeLoc === loc.id && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 dark-glass p-3 rounded-xl pointer-events-none shadow-xl"
                      >
                        <div className="font-heading font-bold text-background mb-1 flex items-center gap-1.5">
                          <MapPin size={14} className="text-primary"/> {loc.name}
                        </div>
                        <div className="text-xs text-background/70 mb-1">{loc.activitiesCount} Activities</div>
                        <div className="text-xs text-primary font-medium">{loc.featuredActivity}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
            
          </div>
        </div>

      </div>
    </section>
  );
}
