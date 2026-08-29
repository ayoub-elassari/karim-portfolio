"use client";

import { motion } from "framer-motion";
import { organizations } from "@/data/organizations";
import { Building2, MapPin } from "lucide-react";

export default function Organizations() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Organizations & Communities</h2>
            <p className="text-foreground/70 text-lg">Groups, NGOs, and local initiatives I have proudly collaborated with.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {organizations.map((org, index) => (
            <motion.div
              key={org.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-5 p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 text-foreground/40">
                <Building2 size={32} />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg mb-1">{org.name}</h3>
                <div className="flex items-center gap-1 text-sm text-foreground/60 mb-3">
                  <MapPin size={14} /> {org.location}
                </div>
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                  {org.role} · {org.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
