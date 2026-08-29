import { profile } from "@/data/profile";
import { Mail, Link as LinkIcon, Users, MapPin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6 md:px-12 relative overflow-hidden bg-grain">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Brand & Mission */}
        <div>
          <h2 className="text-3xl font-heading font-bold text-background mb-4">
            {profile.name.toUpperCase()}
          </h2>
          <p className="text-background/70 max-w-sm mb-6">
            {profile.title}. {profile.tagline}
          </p>
          <div className="flex items-center gap-2 text-background/60">
            <MapPin size={18} />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-heading font-semibold text-lg mb-4 text-background/90">Navigation</h3>
          <ul className="space-y-3">
            {["Home", "About", "Activities", "Impact", "Gallery", "Contact"].map((item) => (
              <li key={item}>
                <Link
                  href={`#${item.toLowerCase()}`}
                  className="text-background/60 hover:text-background transition-colors"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-heading font-semibold text-lg mb-4 text-background/90">Connect</h3>
          <ul className="space-y-4 text-background/60">
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-background transition-colors">
                <Mail size={18} />
                <span>{profile.email}</span>
              </a>
            </li>
            <li>
              <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-background transition-colors">
                <Users size={18} />
                <span>Instagram</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-background transition-colors">
                <LinkIcon size={18} />
                <span>LinkedIn</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 mt-16 pt-8 border-t border-background/10 text-center text-background/40 text-sm">
        <p>© 2026 {profile.name}. Built to document a journey of service and community impact.</p>
      </div>
    </footer>
  );
}
