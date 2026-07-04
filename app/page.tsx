import Navbar from "@/components/ui/Navbar";
import FloatingCallBar from "@/components/ui/FloatingCallBar";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Pricing from "@/components/sections/Pricing";
import WhyUs from "@/components/sections/WhyUs";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="continut">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <Pricing />
        <WhyUs />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCallBar />
    </>
  );
}
