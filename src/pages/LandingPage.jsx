import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import Curriculum from "../components/Curriculum";
import AIIntegration from "../components/AIIntegration";
import CareerSupport from "../components/CareerSupport";
import Faculty from "../components/Faculty";
import Pricing from "../components/Pricing";
import Guarantee from "../components/Guarantee";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <main className="w-full min-h-screen bg-slate-50">
      <Hero />
      <Benefits />
      <Curriculum />
      <AIIntegration />
      <CareerSupport />
      <Faculty />
      <Pricing />
      <Guarantee />
      <FAQ />
      <Footer />
    </main>
  );
}
