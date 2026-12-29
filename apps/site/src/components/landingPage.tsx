import { onSettled } from 'solid-js';
import { observeReveals } from '../motion';
import Api from './api';
import ClosingPanel from './closingPanel';
import FAQ from './faq';
import Features from './features';
import Footer from './footer';
import Hero from './hero';
import Hosts from './hosts';
import Logs from './logs';
import Navbar from './navbar';
import QuickStart from './quickStart';
import Stats from './stats';

export default function LandingPage() {
  onSettled(observeReveals);

  return (
    <div class="overflow-x-clip">
      <a
        href="#main"
        class="sr-only z-50 rounded-md bg-white px-4 py-2 text-sm text-neutral-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <div class="frame border-t border-line">
          <Logs />
          <Features />
          <Stats />
          <Hosts />
          <Api />
          <QuickStart />
          <FAQ />
          <ClosingPanel />
        </div>
      </main>
      <Footer />
    </div>
  );
}
