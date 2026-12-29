import { createSignal } from 'solid-js';
import { LINKS, VERSION } from '../links';
import CopyButton from './copyButton';
import DashboardWindow, { type DashboardView } from './dashboard/window';
import GlowField from './glowField';
import { ChevronIcon, GitHubIcon } from './icons';
import TabList from './tabList';

const INSTALL_COMMAND =
  'docker run -d --name beacon -p 8000:8000 -v /var/run/docker.sock:/var/run/docker.sock ssshashank/beacon:latest';

const VIEWS: ReadonlyArray<{ value: DashboardView; label: string }> = [
  { value: 'info', label: 'Info' },
  { value: 'stats', label: 'Stats' },
  { value: 'logs', label: 'Logs' },
  { value: 'processes', label: 'Processes' },
];

export default function Hero() {
  const [view, setView] = createSignal<DashboardView>('stats');

  return (
    <section class="relative isolate -mt-16 overflow-hidden pt-16">
      <GlowField class="hero-glow -z-10" center={0.7} edge={0.9} />

      <div class="mx-auto max-w-[1200px] px-5 pt-16 text-center sm:px-10 sm:pt-20">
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
        <div class="enter mx-auto mt-8 flex max-w-[34rem] items-center gap-3 rounded-lg border border-white/10 bg-[#121317] py-2 pr-2 pl-4 text-left text-sm [animation-delay:240ms]">
          <code class="min-w-0 flex-1 truncate" title={INSTALL_COMMAND}>
            <span class="mr-2 font-bold text-accent select-none" aria-hidden="true">$</span>
            {INSTALL_COMMAND}
          </code>
          <CopyButton
            text={INSTALL_COMMAND}
            class="rounded-md bg-white/10 px-3 py-1.5 font-medium hover:bg-white/20"
          />
        </div>
        <div class="enter mt-6 flex flex-wrap justify-center gap-3 [animation-delay:320ms]">
          <a href="#quickstart" class="button-primary">Get started</a>
          <a href={LINKS.github} target="_blank" rel="noopener" class="button-glass">
            <GitHubIcon size={17} />
            View on GitHub
          </a>
        </div>
      </div>

      <div class="enter-window mx-auto max-w-[1400px] px-3 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-28">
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
