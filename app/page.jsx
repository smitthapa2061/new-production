import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import Services from "@/app/components/Services";
import Stats from "@/app/components/Stats";
import Features from "@/app/components/Features";
import Projects from "@/app/components/Projects";
import Team from "@/app/components/Team";
import Clients from "@/app/components/Clients";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Stats />
        <Features />
        <Projects />
        <Team />
     
        <Contact />
      </main>
      <Footer />
    </>
  );
}
