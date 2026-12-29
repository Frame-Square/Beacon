import { createSignal } from 'solid-js';
import { LINKS, VERSION } from '../links';
import DashboardWindow, { type DashboardView } from './dashboard/window';
import GlowField from './glowField';
import { ChevronIcon, GitHubIcon } from './icons';
import TabList from './tabList';

const VIEWS: ReadonlyArray<{ value: DashboardView; label: string }> = [
  { value: 'stats', label: 'Stats' },
  { value: 'logs', label: 'Logs' },
  { value: 'processes', label: 'Processes' },
  { value: 'info', label: 'Info' },
];

export default function Hero() {
  const [view, setView] = createSignal<DashboardView>('stats');

  return (
    <section class="relative isolate -mt-16 overflow-hidden pt-16">
      <GlowField class="hero-glow -z-10" center={0.72} edge={1} />

      <div class="mx-auto max-w-[1200px] px-5 pt-16 text-center sm:px-10 sm:pt-24">
        <a
          href={LINKS.releases}
          target="_blank"
          rel="noopener"
          class="enter inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 py-1.5 pr-3 pl-3.5 text-sm text-neutral-300 transition-colors hover:text-ink"
        >
          {VERSION} is out
          <ChevronIcon size={14} />
        </a>
        <h1 class="enter mx-auto mt-7 max-w-[14ch] sm:max-w-[21ch] text-[clamp(2.75rem,7.4vw,5.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance [animation-delay:80ms]">
          See what your containers are doing
        </h1>
        <p class="enter mx-auto mt-6 max-w-[35rem] text-base leading-relaxed text-neutral-300 [animation-delay:160ms] sm:text-lg">
          Beacon is an open-source dashboard for Docker. Live logs, stats, files and processes,
          served from one small container.
        </p>
        <div class="enter mt-8 flex flex-wrap justify-center gap-3 [animation-delay:240ms]">
          <a href="#quickstart" class="button-primary">Get started</a>
          <a href={LINKS.github} target="_blank" rel="noopener" class="button-glass">
            <GitHubIcon size={17} />
            View on GitHub
          </a>
        </div>
      </div>

      <div class="enter-window mx-auto max-w-[1120px] px-3 pt-14 pb-16 sm:px-10 sm:pt-20 sm:pb-28">
        <div class="mx-auto mb-4 w-fit rounded-full border border-white/10 bg-base/90 p-1">
          <TabList label="Dashboard views" idPrefix="view" tabs={VIEWS} value={view()} onChange={setView} />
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
