"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { documents } from "@/data/documents";
import { FileText, Download, Eye, X, Award, FileBadge } from "lucide-react";

export default function Documents() {
  const [previewDoc, setPreviewDoc] = useState<string | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case "Certificate": return <Award size={32} className="text-accent" />;
      case "Letter": return <FileText size={32} className="text-primary" />;
      case "Recommendation": return <FileBadge size={32} className="text-foreground" />;
      default: return <FileText size={32} />;
    }
  };

  return (
    <section className="py-24 bg-muted relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Proof of Participation</h2>
          <p className="text-foreground/70 max-w-2xl text-lg">
            Official certificates, recommendation letters, and documents verifying my volunteer experience and community involvement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {documents.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-3xl p-8 shadow-sm border border-border group"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                  {getIcon(doc.type)}
                </div>
                {doc.status === "Placeholder" && (
                  <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold rounded-full uppercase tracking-wider">
                    Coming Soon
                  </span>
                )}
              </div>
              
              <h3 className="text-2xl font-heading font-bold text-foreground mb-2">{doc.title}</h3>
              <p className="text-foreground/70 mb-8">{doc.organization} · {doc.date}</p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setPreviewDoc(doc.title)}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-muted hover:bg-primary hover:text-white transition-colors rounded-xl font-medium text-sm"
                >
                  <Eye size={16} /> Preview
                </button>
                <button 
                  disabled
                  className="w-12 flex items-center justify-center bg-muted text-foreground/40 rounded-xl cursor-not-allowed"
                >
                  <Download size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Document Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setPreviewDoc(null)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-card rounded-3xl overflow-hidden shadow-2xl p-12 text-center"
            >
              <button 
                onClick={() => setPreviewDoc(null)}
                className="absolute top-6 right-6 text-foreground/50 hover:text-foreground transition-colors p-2"
              >
                <X size={24} />
              </button>

              <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center mb-6">
                <FileText size={48} className="text-primary/40" />
              </div>
              
              <h3 className="text-3xl font-heading font-bold mb-4">{previewDoc}</h3>
              <p className="text-foreground/70 mb-8 max-w-md mx-auto">
                This document is currently a placeholder. Karim will upload the official verified document here soon.
              </p>
              
              <div className="inline-block px-6 py-3 bg-accent/10 text-accent font-bold rounded-xl border border-accent/20">
                PENDING UPLOAD
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
