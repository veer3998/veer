import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

// Components
import MarketTicker from "./components/MarketTicker";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExpertiseSection from "./components/ExpertiseSection";
import ProcessSection from "./components/ProcessSection";
import StrategySection from "./components/StrategySection";
import RiskSection from "./components/RiskSection";
import TechnologySection from "./components/TechnologySection";
import WhyUsSection from "./components/WhyUsSection";
import CTASection from "./components/CTASection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-[#050505]" data-testid="home-page">
      <MarketTicker />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ProcessSection />
        <StrategySection />
        <RiskSection />
        <TechnologySection />
        <WhyUsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: '#0A0A0A',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#F8FAFC',
          },
        }}
      />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
