import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ShowcaseSlider from './components/ShowcaseSlider';
import Services from './components/Services';
import AIMusic from './components/AIMusic';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Pricing from './components/Pricing';
import NewsAndProjects from './components/NewsAndProjects';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#050816' }}>
      <Navbar />
      <Hero />
      <Stats />
      <ShowcaseSlider />
      <Services />

      {/* Section divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <AIMusic />

      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <Portfolio />

      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <Process />

      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <Pricing />

      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <Testimonials />

      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <About />

      <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <Team />

      <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <Contact />

      <Footer />

      {/* AI Chat Widget */}
      <AIChatWidget />

      {/* Back to Top */}
      <a
        href="#home"
        className="fixed bottom-6 left-6 z-50 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-purple-500/30 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-sm shadow-lg"
        aria-label="Back to top"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </a>
    </div>
  );
}
