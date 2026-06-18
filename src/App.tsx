import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import CorePitch from './components/CorePitch';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Packages from './components/Packages';
import Process from './components/Process';
import BuiltFor from './components/BuiltFor';
import About from './components/About';
import FAQ from './components/FAQ';
import CtaBanner from './components/CtaBanner';
import Contact from './components/Contact';
import Footer from './components/Footer';

function LenisProvider() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
  return null;
}

export default function App() {
  return (
    <>
      <LenisProvider />
      <div className="noise-overlay" style={{ minHeight: '100vh' }}>
        <Navbar />
        <Hero />
        <Features />
        <CorePitch />
        <WhyUs />
        <Testimonials />
        <Packages />
        <Process />
        <BuiltFor />
        <About />
        <FAQ />
        <CtaBanner />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
