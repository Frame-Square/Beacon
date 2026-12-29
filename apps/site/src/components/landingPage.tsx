import Navbar from './navbar';
import Hero from './hero';
import Features from './features';
import Hosts from './hosts';
import QuickStart from './quickStart';
import FAQ from './faq';
import Footer from './footer';

export default function LandingPage() {
  return (
    <div class="overflow-x-clip">
      <a
        href="#main"
        class="sr-only z-50 rounded-md bg-white px-4 py-2 text-sm text-neutral-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" class="frame">
        <Hero />
        <Features />
        <Hosts />
        <QuickStart />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
