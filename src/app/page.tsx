import Hero from "@/components/Hero"
import CTA from "@/components/CTA"
import FAQ from "@/components/FAQ"
import About from "@/components/AboutUs"
import Bento from "@/components/Bento"
import LeaderVideoSection from "@/components/AboutYou"
import HowItWorks from "@/components/HowItWorks";
import TrustBuilder from "@/components/TrustBuilder";
import Compliance from "@/components/Compliance";

export default function Home() {
  return (
    <div className="flex flex-col justify-items-center min-h-screen">
      <Hero/>
      <About/>
      <Compliance/>
      <LeaderVideoSection/>
      <TrustBuilder/>
      <HowItWorks/>
      <Bento/>
      <FAQ/>
      <CTA/>
    </div>
  );
}
