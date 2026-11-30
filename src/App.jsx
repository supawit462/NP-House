import { useEffect } from 'react';
import startMotion from './motion.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Designs from './components/Designs.jsx';
import Works from './components/Works.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(startMotion, []);
  return <><Header /><main><Hero /><About /><Designs /><Works /><Contact /></main><Footer /></>;
}
