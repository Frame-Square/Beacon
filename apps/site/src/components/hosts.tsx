import type { JSX } from '@solidjs/web/jsx-runtime';
import type { Component } from 'solid-js';
import { createTicker } from '../motion';
import { BoxIcon, ContainerIcon, FileIcon, LayersIcon, NetworkIcon, PlusIcon, VolumeIcon } from './icons';

const HOSTS = [
  { name: 'My Local', initials: 'ML', color: '#22c55e', url: 'unix:///var/run/docker.sock' },
  { name: 'Home Lab', initials: 'HL', color: '#60a5fa', url: 'https://192.168.1.50:2376' },
  { name: 'Prod VPS', initials: 'PV', color: '#fb923c', url: 'https://docker.example.com:2376' },
  { name: 'Staging', initials: 'S', color: '#a78bfa', url: 'https://staging.example.com:2376' },
];

const SWITCH_MS = 2200;

function HostsPanel() {
  // Walk through the first three hosts twice, ending on the local one.
  const { tick, ref } = createTicker(SWITCH_MS, 6);
  const isActive = (index: number) => tick() % 3 === index;

  return (
    <div ref={ref} data-reveal aria-hidden="true" class="fade-b rounded-xl border border-line bg-surface p-3 font-mono text-[13px] select-none sm:p-4">
      <div class="flex items-center justify-between border-b border-line-strong pb-3">
        <span class="text-base text-neutral-200">Hosts</span>
        <span class="flex items-center gap-1.5 rounded bg-accent px-2.5 py-1 text-xs font-bold text-neutral-950">
          <PlusIcon size={12} /> Add Host
        </span>
      </div>
      <div class="mt-3 space-y-2">
        {HOSTS.map((host, index) => (
          <div class={['flex items-center gap-3 rounded-md p-3 transition-colors duration-500', isActive(index) ? 'bg-raised' : '']}>
            <span
              class="flex size-10 shrink-0 items-center justify-center rounded font-bold"
              style={{ color: host.color, background: `${host.color}22` }}
            >
              {host.initials}
            </span>
            <span class="min-w-0 flex-1">
              <span class="block font-bold text-white">{host.name}</span>
              <span class="block truncate text-xs text-neutral-400">{host.url}</span>
            </span>
            <span
              class={[
                'rounded border border-emerald-500/60 px-1.5 text-[11px] text-emerald-400 transition-opacity duration-500',
                isActive(index) ? 'opacity-100' : 'opacity-0',
              ]}
            >
              Active
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const TILE_ROWS: Component<{ size?: number }>[][] = [
  [FileIcon, NetworkIcon, BoxIcon, VolumeIcon],
  [BoxIcon, VolumeIcon, LayersIcon, NetworkIcon, ContainerIcon],
  [NetworkIcon, ContainerIcon, VolumeIcon, LayersIcon],
];

function TilesVisual() {
  return (
    <div class="fade-radial flex h-full flex-col items-center justify-center gap-3">
      {TILE_ROWS.map((row, rowIndex) => (
        <div class="flex gap-3">
          {row.map((Icon, index) => {
            const lit = rowIndex === 1 && index > 0 && index < 4;
            return (
              <span
                class={[
                  'flex size-16 shrink-0 items-center justify-center rounded-xl border sm:size-[72px]',
                  lit ? 'tile-lit border-line-strong bg-surface text-ink' : 'border-line bg-[#0f0f11] text-neutral-600',
                ]}
                style={{ 'animation-delay': `${index * 0.8}s` }}
              >
                <Icon size={26} />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function SingleContainerVisual() {
  return (
    <div class="fade-radial relative flex h-full items-center justify-center">
      <div class="hatch absolute inset-x-0 top-0 bottom-[calc(50%+44px)] border-b border-line-strong" />
      <div class="hatch absolute inset-x-0 top-[calc(50%+44px)] bottom-0 border-t border-line-strong" />
      <div class="absolute inset-y-0 left-1/2 w-[88px] -translate-x-1/2 border-x border-line-strong" />
      <div class="absolute inset-y-0 left-1/2 w-[264px] -translate-x-1/2 border-x border-line" />
      <div class="tile-lit relative flex size-[88px] items-center justify-center rounded-2xl border border-neutral-500 bg-base">
        <span class="flex size-12 items-center justify-center rounded-lg bg-white font-mono text-2xl font-bold text-neutral-950">
          B
        </span>
      </div>
    </div>
  );
}

function GridCell(props: { visual: JSX.Element; title: string; children: JSX.Element }) {
  return (
    <div data-reveal class="min-w-0 px-5 pb-12 sm:px-10 sm:pb-16">
      <div aria-hidden="true" class="h-72 overflow-hidden sm:h-80">{props.visual}</div>
      <h3 class="text-xl font-medium tracking-tight">{props.title}</h3>
      <p class="mt-2 max-w-[44ch] leading-relaxed text-muted">{props.children}</p>
    </div>
  );
}

export default function Hosts() {
  return (
    <section id="hosts" aria-labelledby="hosts-title" class="border-t border-line">
      <div class="grid grid-cols-1 items-center gap-12 px-5 py-20 sm:px-10 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h2 id="hosts-title" class="heading heading-fade max-w-[19ch]">
            All your Docker hosts in one place
          </h2>
          <p class="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted">
            Switch between your laptop, a home server and a VPS from the same dashboard. Add a host
            by its socket path, or over TCP with TLS certificates.
          </p>
        </div>
        <HostsPanel />
      </div>
      <div class="grid grid-cols-1 divide-y divide-line border-t border-line lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <GridCell visual={<TilesVisual />} title="Images, volumes and networks too">
          See an image’s layers and size, which containers use a volume, and who is connected to a
          network. Delete the ones you no longer need.
        </GridCell>
        <GridCell visual={<SingleContainerVisual />} title="Nothing else to run">
          One static Rust binary serves the API and the dashboard. The image is under 10 MB, with no
          database and no agents.
        </GridCell>
      </div>
    </section>
  );
}
