import type { Component } from 'solid-js';
import { createTicker } from '../motion';
import { CpuIcon, DiskIcon, MemoryIcon, NetworkIcon, PortIcon } from './icons';

interface Metric {
  label: string;
  icon: Component<{ size?: number; color?: string }>;
  color: string;
  /** Sample readings, shown one after another. */
  values: string[];
}

/* Labels and colours match the dashboard's Stats tab. */
const METRICS: Metric[] = [
  { label: 'CPU', icon: CpuIcon, color: '#82f969', values: ['4.75 %', '6.10 %', '12.84 %', '8.32 %', '5.07 %'] },
  { label: 'Memory', icon: MemoryIcon, color: '#8b5cf6', values: ['412.6 MB', '413.0 MB', '418.9 MB', '417.2 MB', '414.8 MB'] },
  { label: 'Network', icon: NetworkIcon, color: '#facc15', values: ['1.9 KB/s', '2.4 KB/s', '18.7 KB/s', '9.3 KB/s', '2.1 KB/s'] },
  { label: 'Disk', icon: DiskIcon, color: '#ff788d', values: ['0 B/s', '4.0 KB/s', '32.0 KB/s', '8.0 KB/s', '0 B/s'] },
  { label: 'PIds', icon: PortIcon, color: '#fb923c', values: ['11', '11', '14', '12', '11'] },
];

const UPDATE_MS = 1500;
const UPDATES = 20;

export default function Stats() {
  const { tick, ref } = createTicker(UPDATE_MS, UPDATES);

  return (
    <section
      aria-labelledby="stats-title"
      class="grid grid-cols-1 items-center gap-12 border-t border-line px-5 py-20 sm:px-10 sm:py-32 lg:grid-cols-2 lg:gap-20"
    >
      <div data-reveal>
        <h2 id="stats-title" class="heading heading-fade max-w-[17ch]">
          Live numbers for every container
        </h2>
        <p class="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted">
          See which container is using the CPU, how close it is to its memory, and what it reads and
          writes. Readings stream straight from Docker, with current, average and peak CPU.
        </p>
      </div>
      <div
        ref={ref}
        data-reveal
        aria-hidden="true"
        class="fade-b rounded-xl border border-line-strong bg-surface p-3 pb-10 font-mono select-none"
      >
        {METRICS.map((metric) => (
          <div class="flex items-center gap-4 rounded-lg px-3 py-4">
            <metric.icon size={20} color={metric.color} />
            <span class="flex-1 font-bold text-white">{metric.label}</span>
            <span class="text-neutral-300 tabular-nums">{metric.values[tick() % metric.values.length]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
