import type { JSX } from '@solidjs/web/jsx-runtime';
import LogsView from './dashboard/logs';
import { ClockIcon, DropletIcon, FileIcon, FollowIcon } from './icons';

function Point(props: { icon: JSX.Element; title: string; children: JSX.Element; alignEnd?: boolean }) {
  return (
    <div class={['flex flex-col', props.alignEnd ? 'lg:items-end lg:text-right' : '']} data-reveal>
      <span class="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-surface text-ink">
        {props.icon}
      </span>
      <h3 class="mt-4 text-lg font-medium tracking-tight">{props.title}</h3>
      <p class="mt-1.5 leading-relaxed text-muted">{props.children}</p>
    </div>
  );
}

export default function Logs() {
  return (
    <section id="features" aria-labelledby="logs-title" class="px-5 py-20 sm:px-10 sm:py-32">
      <div class="mx-auto max-w-2xl text-center" data-reveal>
        <h2 id="logs-title" class="heading">Logs you can read at a glance</h2>
        <p class="mt-5 text-lg leading-relaxed text-muted">
          Open a container and its last 100 lines are there. New ones arrive as they are written.
        </p>
      </div>
      <div class="mt-14 grid items-center gap-12 sm:mt-20 lg:grid-cols-[1fr_minmax(0,2.3fr)_1fr] lg:gap-8">
        <div class="order-2 grid gap-10 sm:grid-cols-2 lg:order-none lg:grid-cols-1 lg:gap-16">
          <Point alignEnd icon={<DropletIcon size={20} />} title="Coloured by level">
            Errors, warnings and notices stand out. Your app’s own ANSI colours are kept.
          </Point>
          <Point alignEnd icon={<FileIcon size={20} />} title="stdout or stderr">
            Every line is tagged with the stream it came from.
          </Point>
        </div>
        <div
          data-reveal="scale"
          role="img"
          aria-label="Beacon log viewer with sample lines: requests in white, warnings in amber and an error in red."
          class="overflow-hidden rounded-2xl border border-line-strong bg-surface p-2 font-mono text-[13px] shadow-[0_30px_90px_-20px_rgb(255_85_0/0.28)] select-none"
        >
          <div class="flex items-center gap-2.5 px-2 pt-1 pb-3">
            <span class="size-2 rounded-full bg-green-500" />
            <span class="text-neutral-400"><span class="text-teal-300">shop-api</span> / logs</span>
          </div>
          <div class="relative h-[400px] overflow-hidden rounded-xl bg-base sm:h-[362px]">
            <LogsView compact />
          </div>
        </div>
        <div class="order-3 grid gap-10 sm:grid-cols-2 lg:order-none lg:grid-cols-1 lg:gap-16">
          <Point icon={<ClockIcon size={20} />} title="Your time or theirs">
            Switch timestamps between your local time and the original from the container.
          </Point>
          <Point icon={<FollowIcon size={20} />} title="Follows the end">
            Scroll up to read and it stays put. One click takes you back to the latest line.
          </Point>
        </div>
      </div>
    </section>
  );
}
