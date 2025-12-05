import Hero from "@/components/Hero";
import About from "@/components/About";
import Impact from "@/components/Impact";
import Media from "@/components/Media";
import Logistics from "@/components/Logistics";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans overflow-x-hidden">
      <Hero />
      <About />
      <Impact />
      <Media />
      <Logistics />
      <CTA />
      
      {/* Simple Footer */}
      <footer className="py-8 text-center text-primary/60 text-sm bg-background">
        <p>© {new Date().getFullYear()} Rotaract Club of Vadodara. All rights reserved.</p>
      </footer>
    </main>
  );
}
