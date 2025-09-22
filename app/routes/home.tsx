import type { Route } from "./+types/home";
import { Header } from "../components/header";
import { Hero } from "../components/hero";
import { AboutUs } from "../components/about-us";
import { MarketSizing } from "../components/market-sizing";
import { CompetitiveAnalysis } from "../components/competitive-analysis";
import { ResearchSection } from "../components/research-section";
import { ContactUs } from "../components/contact-us";
import { Footer } from "../components/footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Orbexa OS" },
    { name: "description", content: "Build with our next generation AI systems" },
  ];
}

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <Hero />
      <AboutUs />
      <MarketSizing />
      <CompetitiveAnalysis />
      <ResearchSection />
      <ContactUs />
      <Footer />
    </div>
  );
}
