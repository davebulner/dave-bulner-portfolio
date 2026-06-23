import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Toolkit from "@/components/Toolkit";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="w-full bg-background relative pt-0 overflow-x-clip">
        <Hero />
        <Projects />
        <Toolkit />
        <Experience />
        <Footer />
      </main>
    </>
  );
}
