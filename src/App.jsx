import React from 'react';
import { TopBar } from './components/TopBar.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { About } from './components/About.jsx';
import { Stats } from './components/Stats.jsx';
import { Industries } from './components/Industries.jsx';
import { Products } from './components/Products.jsx';
import { Brands } from './components/Brands.jsx';
import { Contact } from './components/Contact.jsx';
import { Footer } from './components/Footer.jsx';

function App() {
  return (
    <>
      <TopBar />
      <Header />
      <Hero />
      <About />
      <Stats />
      <Industries />
      <Products />
      <Brands />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
