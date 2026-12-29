import { LINKS } from '../links';
import { GitHubIcon } from './icons';
import Logo from './logo';

const SECTIONS = [
  { href: '#features', label: 'Features' },
  { href: '#hosts', label: 'Hosts' },
  { href: '#api', label: 'API' },
  { href: '#quickstart', label: 'Quick start' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  return (
    <header class="site-header sticky top-0 z-40">
      <div class="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-10 md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="/" aria-label="Beacon home" class="justify-self-start rounded-md">
          <Logo />
        </a>
        <nav aria-label="Main" class="hidden items-center gap-7 text-sm md:flex">
          {SECTIONS.map((link) => (
            <a href={link.href} class="text-neutral-300 transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div class="flex items-center gap-5 justify-self-end text-sm">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener"
            aria-label="Beacon on GitHub"
            class="rounded-md text-neutral-300 transition-colors hover:text-ink"
          >
            <GitHubIcon size={20} />
          </a>
          <a
            href="#quickstart"
            class="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-medium transition-colors hover:bg-white/20"
          >
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
