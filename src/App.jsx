import React from 'react';
import { Navbar, Hero, Marquee } from './navbar_hero';
import Problems from './problems';
import Services from './services';
import SelectedWork from './selected_work';
import Testimonials from './testimonials';
import { Process, Faq } from './process';
import About from './about';
import Experience from './experience';
import TechStack from './tech-stack';
import Contact, { Footer, WhatsAppButton } from './contact';
import Chatbot from './chatbot';
import { useSpotlight } from './motion';

function App() {
  useSpotlight();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Problems />
        <Services />
        <SelectedWork />
        <Testimonials />
        <Process />
        <About />
        <Experience />
        <TechStack />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <Chatbot />
    </>
  );
}

export default App;
