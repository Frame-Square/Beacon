import { createSignal } from 'solid-js';
import { LINKS, VERSION } from '../links';
import DashboardWindow, { type DashboardView } from './dashboard/window';
import HeroScene from './heroScene';
import TabList from './tabList';

const VIEWS: ReadonlyArray<{ value: DashboardView; label: string }> = [
  { value: 'logs', label: 'Logs' },
  { value: 'stats', label: 'Stats' },
  { value: 'processes', label: 'Processes' },
  { value: 'info', label: 'Info' },
];

export default function Hero() {
  const [view, setView] = createSignal<DashboardView>('logs');

  return (
    <section>
      <div class="px-5 pt-16 pb-14 sm:px-10 sm:pt-28 sm:pb-20">
        <a
          href={LINKS.releases}
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <span class="size-2 rounded-full bg-accent shadow-[0_0_0_4px_rgb(255_85_0/0.18)]" />
          {VERSION} is out
        </a>
        <h1 class="mt-6 max-w-[13ch] text-[clamp(2.75rem,7.2vw,5.25rem)] leading-[0.99] font-medium tracking-[-0.045em] sm:max-w-[16ch]">
          See what your containers are doing
        </h1>
        <p class="mt-6 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg">
          Beacon is an open-source dashboard for Docker. Live logs, stats, files and processes,
          served from one small container.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="#quickstart"
            class="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-accent-hover"
          >
            Get started
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener"
            class="rounded-lg border border-line-strong px-5 py-3 text-sm font-medium transition-colors hover:bg-surface"
          >
            View on GitHub
          </a>
        </div>
      </div>

      <div class="relative isolate overflow-hidden px-3 pt-24 pb-14 sm:px-10 sm:pb-20 lg:px-28">
        <HeroScene />
        <div class="notch z-10">
          <TabList
            label="Dashboard views"
            idPrefix="view"
            tabs={VIEWS}
            value={view()}
            onChange={setView}
          />
        </div>
        <div
          id="view-panel"
          role="tabpanel"
          aria-labelledby={`view-${view()}`}
          tabindex="0"
          class="rounded-xl"
        >
          <DashboardWindow view={view()} />
        </div>
      </div>
    </section>
  );
}
