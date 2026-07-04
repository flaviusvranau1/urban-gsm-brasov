import Navbar from "@/components/ui/Navbar";
import FloatingCallBar from "@/components/ui/FloatingCallBar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Pricing from "@/components/sections/Pricing";
import WhyUs from "@/components/sections/WhyUs";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import { faqItems } from "@/content/faq";

// FAQ rich results for Google, generated from the same content as the section.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ScrollProgress />
      <Navbar />
      <main id="continut">
        <Hero />
        <TrustBar />
        <Services />
        <Process />
        <Pricing />
        <WhyUs />
        <BeforeAfter />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCallBar />
    </>
  );
}
