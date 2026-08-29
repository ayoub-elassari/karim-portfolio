"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    id: "t1",
    quote: "Karim was always willing to help and actively participated in our community activities. His dedication and energy were invaluable to our team during the winter campaigns.",
    name: "Placeholder — Volunteer Coordinator",
    role: "Local NGO",
  },
  {
    id: "t2",
    quote: "A reliable and compassionate individual. Karim showed great leadership qualities when organizing the youth mentorship programs, bringing smiles to many faces.",
    name: "Placeholder — Community Leader",
    role: "Youth Center",
  },
  {
    id: "t3",
    quote: "I highly recommend Karim for any volunteer program. He takes responsibility seriously and always looks for ways to improve the impact of our initiatives.",
    name: "Placeholder — Event Organizer",
    role: "Environmental Alliance",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-muted relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Words From The Community</h2>
          <p className="text-foreground/70">What organizers and coordinators have said about our collaborations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-card p-8 rounded-3xl shadow-sm border border-border relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="absolute -top-5 -left-5 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Quote size={80} fill="currentColor" />
              </div>
              <div className="relative z-10">
                <p className="text-foreground/80 leading-relaxed italic mb-8 min-h-[120px]">
                  "{t.quote}"
                </p>
                <div className="border-t border-border pt-6">
                  <h4 className="font-heading font-bold text-foreground">{t.name}</h4>
                  <p className="text-sm text-primary font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
