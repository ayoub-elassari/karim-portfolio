"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { activities, Activity } from "@/data/activities";
import { ArrowRight, X, Users, MapPin, Target } from "lucide-react";

export default function Activities() {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  return (
    <section id="activities" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">What I Do</h2>
          <p className="text-foreground/70 max-w-2xl text-lg">
            Core areas of volunteer work and community initiatives I've been involved in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full"
              onClick={() => setSelectedActivity(activity)}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={activity.image} 
                  alt={activity.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                  {activity.category}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="text-sm text-foreground/50 font-medium mb-2 flex items-center gap-2">
                  <span>{activity.date}</span>
                  <span>·</span>
                  <span>{activity.location}</span>
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-3">{activity.title}</h3>
                <p className="text-foreground/70 mb-6 flex-grow line-clamp-3">{activity.description}</p>
                
                <div className="flex items-center text-primary font-medium group-hover:text-accent transition-colors">
                  <span className="mr-2">View Activity</span>
                  <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Activity Detail Modal */}
      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedActivity(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10"
            >
              <button 
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X size={20} />
              </button>

              {/* Image Sidebar */}
              <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                <img 
                  src={selectedActivity.image} 
                  alt={selectedActivity.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content Area */}
              <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto no-scrollbar">
                <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold text-xs rounded-full mb-6">
                  {selectedActivity.category}
                </div>
                
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                  {selectedActivity.title}
                </h2>
                
                <div className="flex flex-wrap gap-4 mb-8 text-sm text-foreground/60 font-medium border-b border-border pb-6">
                  <div className="flex items-center gap-1.5"><MapPin size={16} /> {selectedActivity.location}</div>
                  <div>Date: {selectedActivity.date}</div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-heading font-semibold flex items-center gap-2 mb-2">
                      <Target size={20} className="text-accent" /> Objective
                    </h4>
                    <p className="text-foreground/80 leading-relaxed">{selectedActivity.objective}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-heading font-semibold mb-2">What We Did</h4>
                    <p className="text-foreground/80 leading-relaxed">{selectedActivity.action}</p>
                  </div>

                  <div className="bg-muted p-6 rounded-2xl mt-8">
                    <h4 className="text-lg font-heading font-semibold mb-2 text-primary">The Impact</h4>
                    <p className="text-foreground/80 leading-relaxed mb-4">{selectedActivity.impact}</p>
                    
                    <div className="flex gap-6 mt-4 pt-4 border-t border-border">
                      <div>
                        <div className="text-3xl font-bold text-foreground">{selectedActivity.peopleReached}+</div>
                        <div className="text-xs text-foreground/60 font-medium uppercase tracking-wider">People Reached</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-foreground">{selectedActivity.volunteers}</div>
                        <div className="text-xs text-foreground/60 font-medium uppercase tracking-wider">Volunteers</div>
                      </div>
                    </div>
                  </div>
                </div>
                
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
