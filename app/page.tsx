import Hero from "./components/Hero";
import Attractions from "./components/Attractions";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import OpeningHours from "./components/OpeningHours";
import Footer from "./components/Footer";
import Testimonials from "./components/Testimonials";
import ScrollToTop from "./components/ui/ScrollToTop";

export default function Home() {
  return (
    <main className="min-h-screen bg-white relative">
      <Hero />
      <OpeningHours />
      <Attractions />
      {/* <Testimonials /> */}
      <Services />
      <FAQ />

      <Footer />
      <ScrollToTop />
    </main>
  );
}
