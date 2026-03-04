import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ProblemCards from "@/components/ProblemCards";
import HowItWorks from "@/components/HowItWorks";
import ProductPreview from "@/components/ProductPreview";
import FeatureGrid from "@/components/FeatureGrid";
import UseCases from "@/components/UseCases";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FooterCTA from "@/components/FooterCTA";
import Footer from "@/components/Footer";
import ProgressRail from "@/components/ProgressRail";

export default function Home() {
  return (
    <>
      <ProgressRail />
      <Navbar />
      <Hero />
      <TrustStrip />
      <ProblemCards />
      <HowItWorks />
      <ProductPreview />
      <FeatureGrid />
      <UseCases />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FooterCTA />
      <Footer />
    </>
  );
}
