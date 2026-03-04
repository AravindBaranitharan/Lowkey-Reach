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
    <main className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-gold/[0.05] blur-[140px]" />
        <div className="absolute right-[-220px] top-[420px] h-[520px] w-[520px] rounded-full bg-blue/[0.04] blur-[130px]" />
        <div className="absolute left-[-260px] top-[980px] h-[480px] w-[480px] rounded-full bg-gold/[0.03] blur-[120px]" />
      </div>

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
    </main>
  );
}
