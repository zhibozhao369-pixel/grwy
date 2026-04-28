/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MouseCursor from './components/MouseCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Competency from './components/Competency';
import SelectedWorks from './components/SelectedWorks';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="relative min-h-screen">
      <MouseCursor />
      <Navbar />
      
      <div className="scroll-container">
        <Hero />
        <Competency />
        <SelectedWorks />
        <Footer />
      </div>
    </main>
  );
}
