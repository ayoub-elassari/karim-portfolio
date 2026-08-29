"use client";

import { motion } from "framer-motion";
import { Globe, ArrowRight } from "lucide-react";

export default function FutureGoals() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-20 h-20 bg-primary/10 rounded-3xl mx-auto flex items-center justify-center text-primary mb-8 rotate-12">
            <Globe size={40} className="-rotate-12" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8">What's Next?</h2>
          
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed mb-12">
            My goal is to continue learning, contributing, and collaborating with people from different backgrounds through volunteering opportunities in Morocco and internationally. I aim to bring my local experience to broader European volunteer programs (Bénévolat) and create cross-cultural impact.
          </p>

          <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold text-lg group">
            Let's build something together 
            <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
