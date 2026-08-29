"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network request
    setTimeout(() => setStatus("success"), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Let's Make An <span className="text-primary">Impact</span> Together
          </h2>
          <p className="text-foreground/70 text-lg mb-10 max-w-md">
            Whether you represent an NGO, a volunteer program, or just want to connect—I'd love to hear from you.
          </p>
          
          <div className="space-y-6">
            <div>
              <div className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-1">Email</div>
              <a href={`mailto:${profile.email}`} className="text-xl font-medium text-foreground hover:text-primary transition-colors">
                {profile.email}
              </a>
            </div>
            <div>
              <div className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-1">Location</div>
              <div className="text-xl font-medium text-foreground">{profile.location}</div>
            </div>
          </div>
        </div>

        <div className="bg-background p-8 md:p-10 rounded-3xl shadow-sm border border-border relative">
          
          {status === "success" ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background rounded-3xl z-10 p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-2">Message Sent!</h3>
              <p className="text-foreground/70 mb-8">Thank you for reaching out. I'll get back to you as soon as possible.</p>
              <button 
                onClick={() => setStatus("idle")}
                className="px-6 py-2 bg-muted text-foreground font-medium rounded-full hover:bg-muted-foreground/10 transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-6 relative z-0">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                required 
                className="w-full px-5 py-4 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Your Name"
              />
            </div>
            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address</label>
              <input 
                type="email" 
                id="email" 
                required 
                className="w-full px-5 py-4 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="you@example.com"
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message</label>
              <textarea 
                id="message" 
                required 
                rows={4}
                className="w-full px-5 py-4 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                placeholder="How can we collaborate?"
              />
            </div>
            
            <button 
              type="submit" 
              disabled={status === "submitting"}
              className="w-full bg-foreground text-background py-4 rounded-xl font-medium hover:bg-primary transition-colors flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {status === "submitting" ? "Sending..." : "Send Message"}
              <Send size={18} className={`transition-transform ${status === "idle" ? "group-hover:translate-x-1 group-hover:-translate-y-1" : ""}`} />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
