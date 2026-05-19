import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CredibilityStrip from "@/components/CredibilityStrip";
import ProblemSection from "@/components/ProblemSection";
import HowItWorks from "@/components/HowItWorks";
import Benefits from "@/components/Benefits";
import Results from "@/components/Results";
import ROICalculator from "@/components/ROICalculator";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <CredibilityStrip />
      <ProblemSection />
      <HowItWorks />
      <Benefits />
      <Results />
      <ROICalculator />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
}
