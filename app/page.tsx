import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VolunteerTimeline from "@/components/VolunteerTimeline";
import Activities from "@/components/Activities";
import ImpactStats from "@/components/ImpactStats";
import Gallery from "@/components/Gallery";
import Interactive3DWall from "@/components/Interactive3DWall";
import Testimonials from "@/components/Testimonials";
import Documents from "@/components/Documents";
import Organizations from "@/components/Organizations";
import MoroccoMap from "@/components/MoroccoMap";
import FutureGoals from "@/components/FutureGoals";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Story Sequence */}
      <Hero />
      <About />
      <VolunteerTimeline />
      <Activities />
      <ImpactStats />
      
      {/* Visual & Interactive Documentary */}
      <Gallery />
      <Interactive3DWall />
      
      {/* Verification & Proof */}
      <Documents />
      <Testimonials />
      <Organizations />
      <MoroccoMap />
      
      {/* Looking Forward & Contact */}
      <FutureGoals />
      <Contact />
      
      <Footer />
    </main>
  );
}
