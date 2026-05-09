import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ContentPillars } from "@/components/ContentPillars";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Works } from "@/components/Works";

export default function Home() {
  return (
    <div className="relative mx-auto min-h-screen max-w-5xl px-5 pb-12 md:px-8">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ContentPillars />
        <Works />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
