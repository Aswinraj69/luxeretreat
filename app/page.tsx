import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Rooms from "@/components/sections/Rooms";
import Events from "@/components/sections/Events";
import Spa from "@/components/sections/Spa";
import SpecialOffers from "@/components/sections/SpecialOffers";
import Gallery from "@/components/sections/Gallery";
import Social from "@/components/sections/Social";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <About />
      <Rooms />
      <Events />
      <Spa />
      <SpecialOffers />
      <Gallery />
      <Social />
      <Footer />
    </main>
  );
}
