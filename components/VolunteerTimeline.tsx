"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/timeline";

export default function VolunteerTimeline() {
  return (
    <section id="timeline" className="py-24 bg-muted relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">My Volunteer Journey</h2>
          <p className="text-foreground/70">A timeline of initiatives and community actions.</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[2px] bg-primary/20 transform md:-translate-x-1/2" />
          
          {/* Animated beam */}
          <motion.div 
            className="absolute left-[24px] md:left-1/2 top-0 w-[2px] bg-primary transform md:-translate-x-1/2 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          <div className="space-y-12 relative">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={item.id} className={`flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''} gap-8 md:gap-16`}>
                  
                  {/* Empty space for alternating layout on desktop */}
                  <div className="hidden md:block flex-1" />

                  {/* Dot */}
                  <div className="absolute left-[25px] md:left-1/2 w-4 h-4 rounded-full bg-primary transform -translate-x-1/2 mt-1.5 shadow-[0_0_0_4px_rgba(45,90,76,0.2)]" />

                  {/* Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="flex-1 ml-12 md:ml-0 bg-card p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-border"
                  >
                    <div className="inline-block px-3 py-1 bg-accent/10 text-accent font-bold text-sm rounded-full mb-4">
                      {item.year}
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-2 text-foreground">{item.title}</h3>
                    <p className="text-primary font-medium text-sm mb-4 uppercase tracking-wider">{item.location}</p>
                    <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
