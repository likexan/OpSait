/**
 * App root — composes all sections, wires the motion system and
 * mounts global chrome (nav, cursor). Sections are ordered as a
 * single editorial document; anchors match nav targets.
 */

import { useEffect } from 'react';
import { initMotion } from './lib/motion';
import { Nav } from './components/Nav';
import { Cursor } from './components/Cursor';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { Intro } from './sections/Intro';
import { Work } from './sections/Work';
import { Capabilities } from './sections/Capabilities';
import { Experiments } from './sections/Experiments';
import { Philosophy } from './sections/Philosophy';
import { Contact } from './sections/Contact';

export default function App() {
  useEffect(() => {
    const cleanup = initMotion();
    return cleanup;
  }, []);

  return (
    <>
      <Nav />
      <Cursor />

      <main id="top">
        <Hero />
        <Intro />
        <div id="work"><Work /></div>
        <div id="capabilities"><Capabilities /></div>
        <div id="experiments"><Experiments /></div>
        <Philosophy />
        <div id="contact"><Contact /></div>
      </main>

      <Footer />
    </>
  );
}