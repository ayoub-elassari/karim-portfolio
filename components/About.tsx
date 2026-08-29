"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Users, Heart, Leaf, UsersRound } from "lucide-react";

const icons = [Users, Heart, Leaf, UsersRound];

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Portrait Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group">
              {/* Portrait Image */}
              <div className="absolute inset-0 bg-primary/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
              <img 
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Karim"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              
              {/* Badge */}
              <div className="absolute bottom-6 right-6 glass px-6 py-3 rounded-2xl z-20 shadow-lg">
                <p className="text-sm font-bold text-foreground uppercase tracking-wider">Based in</p>
                <p className="text-xl font-heading font-semibold text-primary">{profile.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8">
              A Journey of <span className="text-primary">Service.</span>
            </h2>
            
            <p className="text-lg text-foreground/80 leading-relaxed mb-12">
              {profile.bio}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {profile.pillars.map((pillar, idx) => {
                const Icon = icons[idx % icons.length];
                return (
                  <div key={pillar.title} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                      <Icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-semibold mb-2">{pillar.title}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
