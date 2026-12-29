import { LINKS } from '../links';
import FrameSquareLogo from './frameSquareLogo';
import Logo from './logo';

const FOOTER_LINKS = [
  { href: LINKS.docs, label: 'Docs' },
  { href: LINKS.github, label: 'GitHub' },
  { href: LINKS.dockerHub, label: 'Docker Hub' },
  { href: LINKS.releases, label: 'Releases' },
  { href: LINKS.dockerApi, label: 'Docker API' },
  { href: LINKS.license, label: 'License' },
];

export default function Footer() {
  return (
    <footer class="border-t border-line">
      <div class="mx-auto flex max-w-[1200px] flex-col gap-8 px-8 py-12 sm:px-16 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div class="flex items-center gap-4">
          <Logo />
          <span class="text-sm text-faint">© 2026</span>
        </div>
        <nav aria-label="Footer" class="flex flex-wrap gap-x-7 gap-y-3 text-sm">
          {FOOTER_LINKS.map((link) => (
            <a href={link.href} target="_blank" rel="noopener" class="text-muted transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div class="border-t border-line">
        <p class="mx-auto flex max-w-[1200px] items-center gap-3 px-8 py-8 text-sm text-muted sm:px-16 lg:px-10">
          Made by
          <FrameSquareLogo class="h-6 w-auto text-ink" />
        </p>
      </div>
    </footer>
  );
}
