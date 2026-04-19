import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-background text-foreground">
      {/* Mesh Gradient Background Fixed */}
      <div className="fixed inset-0 z-[-1] opacity-30 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-neon-purple/30 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[10%] right-[20%] w-[35vw] h-[35vw] bg-neon-blue/20 rounded-full blur-[100px] animate-pulse-slow delay-75" />
      </div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
