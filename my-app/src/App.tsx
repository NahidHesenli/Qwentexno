import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import AboutUs from './components/AboutUs';
import Information from './components/Information';
import GetOffer from './components/GetOffer';
import Contact from './components/Contact';
import Clients from './components/Clients';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white-smoke font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Clients />
        <AboutUs />
        <Information />
        <GetOffer />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
