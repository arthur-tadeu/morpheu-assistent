import React from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Features from './sections/Features';
import HowItWorks from './sections/HowItWorks';
import UseCases from './sections/UseCases';
import Security from './sections/Security';
import Support from './sections/Support';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <UseCases />
        <Security />
        <Support />
      </main>
      <Footer />
    </div>
  );
}

export default App;
