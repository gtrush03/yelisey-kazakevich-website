import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Headshots from "@/components/Headshots";
import Training from "@/components/Training";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Headshots />
      <Training />
      <Awards />
      <Contact />
      <Footer />
    </main>
  );
}
