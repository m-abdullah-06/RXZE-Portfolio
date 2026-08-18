import Hero from "@/components/sections/Hero";
import Reel from "@/components/sections/Reel";
import Projects from "@/components/sections/Projects";
import Philosophy from "@/components/sections/Philosophy";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import LandingIntro from "@/components/ui/LandingIntro";

export default function Home() {
  return (
    <main>
      <LandingIntro />
      <Hero />
      <Reel />
      <Projects />
      <Philosophy />
      <Services />
      <Testimonials />
      <Contact />
    </main>
  );
}
