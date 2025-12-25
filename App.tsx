import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import SystemMap from './components/SystemMap';
import Comparison from './components/Comparison';
import Results from './components/Results';
import Founder from './components/Founder';
import FAQ from './components/FAQ';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-black selection:bg-brand-purple selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <SystemMap />
        <div id="results">
          <Results />
        </div>
        <Comparison />
        <Founder />
        <div id="faq">
          <FAQ />
        </div>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;