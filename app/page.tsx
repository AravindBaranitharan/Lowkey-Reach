import FAQ from "@/components/FAQ";
import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/Footer";
import FooterCTA from "@/components/FooterCTA";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import ProblemCards from "@/components/ProblemCards";
import ProductPreview from "@/components/ProductPreview";
import ProgressRail from "@/components/ProgressRail";
import Testimonials from "@/components/Testimonials";
import TrustStrip from "@/components/TrustStrip";
import UseCases from "@/components/UseCases";

export default function Home() {
  return (
    <main className="relative pb-16 pt-6 sm:pt-8">
      <div className="clay-blob-wrap">
        <div className="clay-blob -left-[12%] -top-[10%] bg-[#8b5cf6]/15 animate-clay-float" />
        <div className="clay-blob -right-[8%] top-[18%] bg-[#ec4899]/12 animate-clay-float-delayed" />
        <div className="clay-blob bottom-[-22%] left-[24%] bg-[#0ea5e9]/12 animate-clay-float-slow" />
        <div className="clay-blob bottom-[8%] right-[20%] bg-[#10b981]/10 animate-clay-float" />
      </div>

      <ProgressRail />

      <div className="container-clay space-y-14 sm:space-y-20">
        <Navbar />
        <Hero />
        <TrustStrip />
        <div className="clay-divider" />
        <ProblemCards />
        <FeatureGrid />
        <ProductPreview />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FooterCTA />
        <Footer />
      </div>
    </main>
  );
}
