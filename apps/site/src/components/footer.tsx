import { LINKS } from '../links';
import FrameSquareLogo from './frameSquareLogo';
import Logo from './logo';

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { href: '#features', label: 'Features' },
      { href: '#hosts', label: 'Hosts' },
      { href: '#quickstart', label: 'Quick start' },
      { href: '#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { href: LINKS.docs, label: 'Docs' },
      { href: LINKS.api, label: 'API overview' },
      { href: LINKS.dockerHub, label: 'Docker Hub' },
      { href: LINKS.dockerApi, label: 'Docker API' },
    ],
  },
  {
    title: 'Project',
    links: [
      { href: LINKS.github, label: 'GitHub' },
      { href: LINKS.releases, label: 'Releases' },
      { href: LINKS.issues, label: 'Issues' },
      { href: LINKS.license, label: 'License' },
    ],
  },
];

export default function Footer() {
  return (
    <footer class="overflow-hidden border-t border-line">
      <div class="mx-auto max-w-[1200px] px-8 sm:px-16 lg:px-10">
        <div class="grid grid-cols-2 gap-x-6 gap-y-12 py-16 sm:grid-cols-3 sm:py-20 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div class="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo />
            <p class="mt-4 max-w-[17rem] leading-relaxed text-muted">
              A small, open-source dashboard for Docker, built with Rust and SolidJS.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav aria-label={column.title}>
              <h2 class="text-sm font-medium">{column.title}</h2>
              <ul class="mt-4 space-y-3 text-sm">
                {column.links.map((link) => {
                  const external = !link.href.startsWith('#');
                  return (
                    <li>
                      <a
                        href={link.href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener' : undefined}
                        class="text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <p class="wordmark" aria-hidden="true">Beacon</p>
      <div class="relative border-t border-line bg-base">
        <div class="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-8 py-7 text-sm text-muted sm:px-16 lg:px-10">
          <span>© 2026 Beacon</span>
          <p class="flex items-center gap-3">
            Made by
            <FrameSquareLogo class="h-6 w-auto text-ink" />
          </p>
        </div>
      </div>
    </footer>
  );
}
