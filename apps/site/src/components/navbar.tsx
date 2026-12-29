import { LINKS } from '../links';
import { GitHubIcon } from './icons';
import Logo from './logo';

const SECTIONS = [
  { href: '#features', label: 'Features' },
  { href: '#quickstart', label: 'Quick start' },
  { href: '#faq', label: 'FAQ' },
];

export default function Navbar() {
  return (
    <header class="sticky top-0 z-40 border-b border-line bg-base/85 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-10">
        <a href="/" aria-label="Beacon home" class="rounded-md">
          <Logo />
        </a>
        <nav aria-label="Main" class="flex items-center gap-5 text-sm sm:gap-7">
          {SECTIONS.map((link) => (
            <a href={link.href} class="hidden text-muted transition-colors hover:text-ink md:inline">
              {link.label}
            </a>
          ))}
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener"
            class="flex items-center gap-2 text-muted transition-colors hover:text-ink"
          >
            <GitHubIcon size={18} />
            GitHub
          </a>
          <a
            href="#quickstart"
            class="hidden rounded-lg bg-ink px-3.5 py-2 font-medium text-neutral-950 transition-colors hover:bg-white sm:inline-block"
          >
            Get started
          </a>
        </nav>
      </div>
    </header>
  );
}
