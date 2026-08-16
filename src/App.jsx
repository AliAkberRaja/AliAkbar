import React from 'react';
import { Navbar, Hero } from './navbar_hero';
import About from './about';
import Experience from './experience';
import Services from './services';
import TechStack from './tech-stack';
import SelectedWork from './selected_work';
import Contact from './contact';

function App() {
  return (
    <div style={{ background: '#012624' }}>
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Services />
      <TechStack />
      <SelectedWork />
      <Contact />
      <footer
        className="w-full py-8 px-6 md:px-10 text-center font-label text-[11px]"
        style={{ background: '#011d1c', color: '#bbc7c6', borderTop: '1px solid rgba(237,255,254,0.08)' }}
      >
        © {new Date().getFullYear()} Ali Akbar. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
