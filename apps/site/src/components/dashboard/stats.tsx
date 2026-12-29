import { createMemo } from 'solid-js';
import { createTicker } from '../../motion';
import { CpuIcon, MemoryIcon, NetworkIcon, PortIcon } from '../icons';
import Section from './section';

const BAR_COUNT = 140;
const READING_MS = 1000;
const LIVE_READINGS = 60;
const SAMPLES = BAR_COUNT + LIVE_READINGS;

/* Fixed sample series, in percent. The dashboard draws one 3px bar per reading. */
const CPU = Array.from({ length: SAMPLES }, (_, i) => {
  const wave = 13 + 6 * Math.sin(i / 6) + 4 * Math.sin(i / 2.3);
  const burst = 38 * Math.exp(-((i - 92) ** 2) / 26) + 24 * Math.exp(-((i - 121) ** 2) / 10);
  const laterBurst = 34 * Math.exp(-((i - 158) ** 2) / 22);
  return wave + burst + laterBurst;
});
const MEMORY = Array.from({ length: SAMPLES }, (_, i) => 22 + i * 0.09 + 1.5 * Math.sin(i / 4));

const CORES = 10;
const HOST_MEMORY_GB = 7.65;

const last = (series: number[]) => series[series.length - 1];
const average = (series: number[]) => series.reduce((sum, value) => sum + value, 0) / series.length;

function Badge(props: { label: string; value: string }) {
  return (
    <span class="rounded-md bg-gray-500/20 px-2.5 py-0.5 text-xs text-neutral-400">
      {props.label} <span class="ml-1 text-white">{props.value}</span>
    </span>
  );
}

function Bars(props: { series: number[]; color: string }) {
  return (
    <div class="mt-5 flex h-20 items-end justify-end gap-[5px] overflow-hidden">
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <span
          class="w-[3px] shrink-0 rounded-xs transition-[height] duration-300"
          style={{ height: `${props.series[i].toFixed(1)}px`, background: props.color }}
        />
      ))}
    </div>
  );
}

const Percent = (props: { value: number }) => (
  <span class="text-lg text-neutral-400">
    {props.value.toFixed(2)} <span class="text-xs">%</span>
  </span>
);

export default function StatsView(props: { paused: boolean }) {
  const { tick, ref } = createTicker(READING_MS, LIVE_READINGS, () => !props.paused);
  const cpu = createMemo(() => CPU.slice(tick(), tick() + BAR_COUNT));
  const memory = createMemo(() => MEMORY.slice(tick(), tick() + BAR_COUNT));
  const memoryUsed = () => `${((last(memory()) / 100) * HOST_MEMORY_GB).toFixed(2)} GB`;

  return (
    <div ref={ref} class="space-y-1.5 p-1">
      <Section icon={<CpuIcon size={15} color="#82f969" />} title="CPU" action={<Percent value={last(cpu())} />}>
        <div class="mt-3 flex flex-wrap gap-2">
          <Badge label="Cores:" value={String(CORES)} />
          <Badge label="Avg CPU:" value={`${average(cpu()).toFixed(2)} %`} />
          <Badge label="Peak CPU:" value={`${Math.max(...cpu()).toFixed(2)} %`} />
        </div>
        <Bars series={cpu()} color="#82f969" />
      </Section>
      <Section icon={<MemoryIcon size={15} color="#8b5cf6" />} title="Memory" action={<Percent value={last(memory())} />}>
        <div class="mt-3 flex flex-wrap gap-2">
          <Badge label="Used Memory:" value={memoryUsed()} />
          <Badge label="Total Memory:" value={`${HOST_MEMORY_GB} GB`} />
        </div>
        <Bars series={memory()} color="#8b5cf6" />
      </Section>
      <Section icon={<PortIcon size={15} color="#fb923c" />} title="PIds">
        <div class="mt-2 flex justify-between text-xs text-neutral-400">
          <span>Running: <span class="text-base font-bold text-white">11</span></span>
          <span>Limit: <span class="text-base font-bold text-white">Unlimited</span></span>
        </div>
      </Section>
      <Section icon={<NetworkIcon size={15} color="#facc15" />} title="Network">
        <div class="mt-3 flex gap-2">
          <Badge label="Read:" value="66 B/s" />
          <Badge label="Write:" value="1.9 KB/s" />
        </div>
      </Section>
    </div>
  );
}
