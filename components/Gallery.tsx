"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages, galleryCategories } from "@/data/gallery";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  const openLightbox = (index: number) => {
    // Find index in the original array to maintain order in lightbox
    const originalIndex = galleryImages.findIndex(img => img.id === filteredImages[index].id);
    setLightboxIndex(originalIndex);
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Moments From The Journey</h2>
            <p className="text-foreground/70 max-w-lg">A visual documentary of community action, teamwork, and solidarity.</p>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {galleryCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "bg-muted text-foreground/70 hover:bg-muted-foreground/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid Simulation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-muted ${
                  index % 4 === 0 || index % 5 === 0 ? "aspect-square" : "aspect-[4/3]"
                }`}
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="text-primary font-bold text-xs uppercase tracking-wider mb-2">{image.category}</div>
                  <h3 className="text-white font-heading font-semibold text-lg">{image.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              {/* Controls */}
              <button onClick={() => setLightboxIndex(null)} className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 z-50">
                <X size={32} />
              </button>
              
              <button onClick={prevImage} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-4 z-50">
                <ChevronLeft size={48} />
              </button>
              
              <button onClick={nextImage} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-4 z-50">
                <ChevronRight size={48} />
              </button>

              {/* Image & Caption */}
              <div className="w-full h-full flex flex-col items-center justify-center p-12 md:p-24">
                <motion.img 
                  key={lightboxIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  src={galleryImages[lightboxIndex].url}
                  alt={galleryImages[lightboxIndex].title}
                  className="max-w-full max-h-[75vh] object-contain shadow-2xl rounded-sm"
                />
                
                <motion.div 
                  key={`caption-${lightboxIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-8 text-center max-w-2xl"
                >
                  <h3 className="text-2xl font-heading font-bold text-white mb-3">{galleryImages[lightboxIndex].title}</h3>
                  <div className="flex items-center justify-center gap-6 text-white/60 text-sm">
                    <span className="flex items-center gap-1.5"><MapPin size={16}/> {galleryImages[lightboxIndex].location}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={16}/> {galleryImages[lightboxIndex].date}</span>
                    <span className="px-3 py-1 bg-primary/20 text-primary font-medium rounded-full ml-2">{galleryImages[lightboxIndex].category}</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
