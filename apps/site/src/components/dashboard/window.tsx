import { Show, type Component } from 'solid-js';
import type { JSX } from '@solidjs/web/jsx-runtime';
import { VERSION } from '../../links';
import { createTabIndicator } from '../../motion';
import { ContainerIcon, LayersIcon, NetworkIcon, VolumeIcon } from '../icons';
import InfoView from './info';
import LogsView from './logs';
import ProcessesView from './processes';
import SidebarGroup, { API_COLOR, SHOP_PROJECT } from './sidebarGroup';
import StatsView from './stats';

export type DashboardView = 'logs' | 'stats' | 'processes' | 'info';

const DESCRIPTIONS: Record<DashboardView, string> = {
  logs: 'The Logs tab, streaming a container’s output with stream, timestamp and level for each line.',
  stats: 'The Stats tab, showing live CPU, memory, process count and network use for a container.',
  processes: 'The Processes tab, listing each process running in a container.',
  info: 'The Info tab, showing a container’s details, port forwards and mounts.',
};

const DETAIL_TABS: ReadonlyArray<{ value: DashboardView | 'files'; label: string }> = [
  { value: 'info', label: 'Info' },
  { value: 'stats', label: 'Stats' },
  { value: 'logs', label: 'Logs' },
  { value: 'files', label: 'Files' },
  { value: 'processes', label: 'Processes' },
];

const RAIL: Component<{ size?: number }>[] = [ContainerIcon, LayersIcon, VolumeIcon, NetworkIcon];

function Rail() {
  return (
    <div class="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-line py-2 md:flex">
      <span class="mb-2 flex size-9 items-center justify-center rounded bg-white font-bold text-neutral-950">B</span>
      {RAIL.map((Icon, index) => (
        <span
          class={[
            'flex size-10 items-center justify-center rounded',
            index === 0 ? 'bg-raised text-white' : 'text-neutral-500',
          ]}
        >
          <Icon size={18} />
        </span>
      ))}
      <span class="mt-auto flex flex-col items-center gap-1 text-[10px] text-neutral-500">
        <span class="size-1.5 rounded-full bg-emerald-500" />
        {VERSION}
      </span>
    </div>
  );
}

function ContainersPanel() {
  return (
    <div class="hidden w-64 shrink-0 p-2 lg:block xl:w-72">
      <div class="flex items-start justify-between border-b border-line pb-3">
        <div>
          <p class="text-sm font-bold text-white">Containers</p>
          <p class="text-[11px] text-neutral-500">6 total</p>
        </div>
        <span class="rounded bg-raised px-1.5 py-0.5 text-[11px] text-neutral-300">5 running</span>
      </div>
      <div class="mt-3 grid grid-cols-3 rounded-md bg-surface p-1 text-center text-[12px]">
        <span class="rounded bg-raised py-1 text-green-400">Running (5)</span>
        <span class="py-1 text-blue-400">All (6)</span>
        <span class="py-1 text-red-400">Closed (1)</span>
      </div>
      <div class="mt-2 space-y-2">
        <SidebarGroup name="shop" color="#facc15" containers={SHOP_PROJECT} selected="shop-api" />
        <SidebarGroup
          name="beacon"
          color="#34d399"
          containers={[{ name: 'beacon', image: 'ssshashank/beacon', color: '#a78bfa', ports: true }]}
        />
      </div>
    </div>
  );
}

/** Keeps every view mounted so switching can cross-fade, sliding in the direction of the tab. */
function ViewLayer(props: { value: DashboardView; active: DashboardView; children: JSX.Element }) {
  const position = (view: DashboardView) => DETAIL_TABS.findIndex((tab) => tab.value === view);
  const side = () => Math.sign(position(props.value) - position(props.active));

  return (
    <div
      class={['view-layer', side() === 0 ? 'is-active' : '']}
      style={{ '--slide': `${side() * 28}px` }}
    >
      {props.children}
    </div>
  );
}

/** Replica of the Beacon dashboard with sample containers. Exposed to screen readers as one image. */
export default function DashboardWindow(props: { view: DashboardView }) {
  const indicator = createTabIndicator(() => props.view);

  return (
    <div
      role="img"
      aria-label={`Beacon dashboard with sample data. ${DESCRIPTIONS[props.view]}`}
      class="overflow-hidden rounded-xl border border-white/10 bg-base font-mono text-[13px] shadow-[0_30px_80px_-10px_rgb(0_0_0/0.75)] select-none"
    >
      <div class="relative flex h-10 items-center border-b border-line bg-surface px-4">
        <div class="flex gap-1.5">
          <span class="size-2.5 rounded-full bg-neutral-700" />
          <span class="size-2.5 rounded-full bg-neutral-700" />
          <span class="size-2.5 rounded-full bg-neutral-700" />
        </div>
        <span class="absolute left-1/2 -translate-x-1/2 text-xs text-neutral-400">localhost:8000</span>
      </div>

      <div class="flex h-[500px] sm:h-[600px] lg:h-[700px]">
        <Rail />
        <ContainersPanel />
        <div class="flex min-w-0 flex-1 flex-col gap-1 p-1.5">
          <div class="flex items-center justify-between rounded-md bg-surface px-3 py-2 text-xs">
            <span class="flex items-center gap-1.5 text-neutral-400">
              Containers <span class="text-neutral-600">›</span>
              <span class="text-white">4c81f0a92be7</span>
            </span>
            <span class="flex items-center gap-2 rounded bg-raised px-2 py-1 text-[11px] font-bold text-white">
              MY LOCAL
            </span>
          </div>

          <div class="flex min-h-0 flex-1 flex-col rounded-md bg-surface p-2">
            <div class="flex items-center gap-2.5 border-b border-line-strong px-1 pb-2.5">
              <span class="size-2 shrink-0 rounded-full bg-green-500" />
              <span class="truncate text-neutral-500">
                <span style={{ color: API_COLOR }}>shop-api</span> / shop-api:latest
              </span>
            </div>
            <div class="mt-2 flex items-center justify-between gap-2">
              <div ref={indicator.ref} class="relative flex rounded-md bg-base p-1 text-xs">
                <Show when={indicator.style()}>
                  {(style) => <span class="tab-indicator inset-y-1 rounded" style={style()} />}
                </Show>
                {DETAIL_TABS.map((tab) => (
                  <span
                    data-tab={tab.value}
                    class={[
                      'relative rounded px-2 py-1 transition-colors duration-300 sm:px-3',
                      tab.value === props.view ? 'text-white' : 'text-neutral-500',
                    ]}
                  >
                    {tab.label}
                  </span>
                ))}
              </div>
              <div
                class={[
                  'hidden rounded-md bg-base p-1 text-xs transition-opacity duration-300 sm:flex',
                  props.view === 'logs' ? 'opacity-100' : 'opacity-0',
                ]}
              >
                <span class="rounded bg-raised px-3 py-1 text-white">Local</span>
                <span class="px-3 py-1 text-neutral-500">Actual</span>
              </div>
            </div>
            <div class="relative mt-2 min-h-0 flex-1 overflow-hidden rounded-md bg-base">
              <ViewLayer value="info" active={props.view}><InfoView /></ViewLayer>
              <ViewLayer value="stats" active={props.view}>
                <StatsView paused={props.view !== 'stats'} />
              </ViewLayer>
              <ViewLayer value="logs" active={props.view}>
                <LogsView paused={props.view !== 'logs'} />
              </ViewLayer>
              <ViewLayer value="processes" active={props.view}><ProcessesView /></ViewLayer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
