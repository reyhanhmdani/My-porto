import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoWall from "./components/LogoWall";
import Projects from "./components/Projects";
import ExperienceBento from "./components/ExperienceBento";
import ContactSection from "./components/ContactSection";
import { SpeedInsights } from "@vercel/speed-insights/react";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#070708] text-[#F4F3F0] min-h-dvh relative overflow-x-clip">
        <Navbar />

        <main>
          <Hero />
          <LogoWall />
          <Projects />
          <ExperienceBento />
        </main>

        <ContactSection />
        <SpeedInsights />
      </div>
    </MotionConfig>
  );
}
