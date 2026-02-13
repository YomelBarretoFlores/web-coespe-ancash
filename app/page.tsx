import { Navbar } from "./components/navbar";
import { Hero } from "./components/hero";
import { LogoCloud } from "./components/logo-cloud";
import { ImpactSection } from "./components/impact-section";
import { GridSection } from "./components/grid-section";
import { Footer } from "./components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <LogoCloud />
      <ImpactSection />
      <GridSection />
      <Footer />
    </main>
  );
}
