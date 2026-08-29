"use client";

import { profile } from "@/data/profile";
import ThreeDCarousel from "./ThreeDCarousel";
import { motion } from "framer-motion";
import { HeartHandshake } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden bg-background">
      
      {/* Decorative gradient background */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[50%] bg-primary/20 rounded-full blur-[120px] pointer-events-none opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[50%] bg-accent/20 rounded-full blur-[120px] pointer-events-none opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full z-10 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16"
        >
          {/* Avatar - Left side on desktop, top on mobile */}
          <div className="flex-shrink-0 relative mt-2 md:mt-4">
            <div className="w-48 h-64 md:w-[280px] md:h-[360px] rounded-3xl p-1.5 bg-gradient-to-tr from-primary to-accent shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Karim" 
                className="w-full h-full object-cover rounded-[20px] border-4 border-background"
              />
            </div>
            {/* Small decorative badge overlapping avatar */}
            <div className="absolute -bottom-4 -right-4 md:-right-6 md:-bottom-6 bg-background p-2 md:p-3 rounded-full shadow-lg">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <HeartHandshake className="w-6 h-6 md:w-8 md:h-8" />
              </div>
            </div>
          </div>

          {/* Text Content - Right side on desktop */}
          <div className="text-center md:text-left flex-1">
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              Volunteer & Community Impact Portfolio
            </span>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Making a difference, <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                one community at a time.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto md:mx-0 leading-relaxed font-medium mb-10">
              {profile.tagline}. Based in {profile.location}, documenting years of social impact, grassroots volunteering, and youth empowerment.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <a 
                href="#activities"
                className="px-8 py-4 bg-foreground text-background rounded-full font-bold hover:bg-primary transition-colors w-full sm:w-auto text-center shadow-lg"
              >
                View My Impact
              </a>
              <a 
                href="#about"
                className="px-8 py-4 bg-background text-foreground border border-border rounded-full font-bold hover:bg-muted transition-colors w-full sm:w-auto text-center"
              >
                My Journey
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10 px-0 md:px-12 mt-4">
        <ThreeDCarousel />
      </div>

    </section>
  );
}
