import React from 'react';
import { Navbar, Hero, Marquee } from './navbar_hero';
import About from './about';
import Experience from './experience';
import Services from './services';
import TechStack from './tech-stack';
import SelectedWork from './selected_work';
import Contact, { Footer } from './contact';
import { useSpotlight } from './motion';

function App() {
  useSpotlight();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Services />
        <TechStack />
        <SelectedWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
