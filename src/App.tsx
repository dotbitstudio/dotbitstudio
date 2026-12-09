import { useState } from "react";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Showcase from "@/components/Showcase";
import ReelBand from "@/components/ReelBand";
import Benefits from "@/components/Benefits";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import { ProjectModal, ReelModal } from "@/components/Modals";

export default function App() {
  const [projectOpen, setProjectOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const openProject = () => setProjectOpen(true);
  const openReel = () => setReelOpen(true);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-paper font-body text-ink">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="noise" aria-hidden="true" />
      <Cursor />
      <Navbar onStartProject={openProject} />
      <main id="main">
        <Hero onOpenReel={openReel} onStartProject={openProject} />
        <Services onStartProject={openProject} />
        <Showcase />
        <ReelBand onOpenReel={openReel} />
        <Benefits onStartProject={openProject} />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <ProjectModal open={projectOpen} onClose={() => setProjectOpen(false)} />
      <ReelModal open={reelOpen} onClose={() => setReelOpen(false)} />
    </div>
  );
}
