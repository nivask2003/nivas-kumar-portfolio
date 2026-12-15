import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { Projects } from "@/components/Projects";
import { Achievements } from "@/components/Achievements";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <MotionProvider>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <TechStack />
        <Projects />
        <Achievements />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
