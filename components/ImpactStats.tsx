"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { impactStats } from "@/data/impact";
import { profile } from "@/data/profile";
import { ShieldCheck, Target, Heart, ArrowUpRight } from "lucide-react";

export default function ValuesAndImpact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" className="py-24 bg-foreground text-background relative overflow-hidden bg-grain">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Values Header */}
        <div className="grid md:grid-cols-2 gap-12 items-end mb-20">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Impact That Matters</h2>
            <p className="text-background/70 text-lg max-w-md">
              Numbers represent more than just statistics; they represent communities supported, environments cleaned, and lives touched.
            </p>
          </div>
          <div className="flex gap-4 md:justify-end">
            <div className="glass px-6 py-4 rounded-2xl border-background/20">
              <p className="text-sm text-background/60 mb-1 uppercase tracking-wider font-semibold">Values</p>
              <div className="flex gap-3 text-background">
                <Heart size={24} />
                <ShieldCheck size={24} />
                <Target size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {impactStats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="dark-glass p-8 rounded-3xl relative overflow-hidden group hover:bg-background/10 transition-colors"
            >
              <ArrowUpRight className="absolute top-6 right-6 text-background/30 group-hover:text-primary transition-colors" size={24} />
              
              <div className="flex items-baseline gap-1 mb-4 mt-8">
                <NumberCounter from={0} to={stat.value} isActive={isInView} />
                <span className="text-3xl md:text-4xl font-bold text-primary">{stat.suffix}</span>
              </div>
              
              <h3 className="text-xl font-heading font-bold mb-2">{stat.label}</h3>
              <p className="text-background/60 text-sm leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <div className="mt-32 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-6xl text-primary/40 block mb-6 leading-none font-serif">"</span>
            <h3 className="text-3xl md:text-5xl font-heading font-bold leading-tight mb-8">
              {profile.statement}
            </h3>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}

// Simple counter animation component
function NumberCounter({ from, to, isActive }: { from: number; to: number; isActive: boolean }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!isActive) return;
    
    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * (to - from) + from));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isActive, from, to]);

  return <span className="text-5xl md:text-6xl font-bold font-heading">{count}</span>;
}
