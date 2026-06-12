import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* ambient grid + floating glow orbs */}
      <div className="ambient-grid" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <Nav />
      <Hero />
      <Work />
      <About />
      <Footer />
    </main>
  );
}
