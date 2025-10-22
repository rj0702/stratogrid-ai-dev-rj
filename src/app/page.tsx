// import Hero from "@/components/Hero"
import CTA from "@/components/CTA"
import FAQ from "@/components/FAQ"
import About from "@/components/AboutUs"
// import Bento from "@/components/Bento"
import LeaderVideoSection from "@/components/AboutYou"
import HowItWorks from "@/components/HowItWorks";
import TrustBuilder from "@/components/TrustBuilder";
import Compliance from "@/components/Compliance";
// import Features from "@/components/Features"
// import IntegrationsSection from "@/components/Integrations"
// import Hero2 from "@/components/Hero2"
import Features2 from "@/components/Features2"
import MainHero from "@/components/MainHero";
// import Hero3 from "@/components/Hero3";
// import Hero4 from "@/components/Hero4";
// import Hero5 from "@/components/Hero5";
// import HeroGrid from "@/components/HeroGrid";
// import { ScrollIcons } from "@/components/scroll-icons";

export default function Home() {
  return (
    <div className="flex flex-col justify-items-center min-h-screen bg-black">
      <MainHero/>
      {/* <Hero5/> */}
      {/* <HeroGrid/> */}
      {/* <Hero3/> */}
      {/* <Hero4/> */}
      <Compliance/>
      <About/>
      {/* <ScrollIcons/> */}
      <LeaderVideoSection/>
      <TrustBuilder/>
      {/* <IntegrationsSection/> */}
      <HowItWorks/>
      <Features2/>
      {/* <Features/>
      <Bento/> */}
      <FAQ/>
      <CTA/>
    </div>
  );
}
