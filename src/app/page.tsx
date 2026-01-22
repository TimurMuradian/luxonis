import HeroSection from "@/components/product/HeroSection";
import WhereToUse from "@/components/product/WhereToUse";
import KeyFeatures from "@/components/product/KeyFeatures";
import TechSpecs from "@/components/product/TechSpecs";
import GettingStarted from "@/components/product/GettingStarted";
import WhyChoose from "@/components/product/WhyChoose";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhereToUse />
      <KeyFeatures />
      <TechSpecs />
      <GettingStarted />
      <WhyChoose/>
    </main>
  )
}