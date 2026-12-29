import { BoxIcon, LayersIcon, LinkIcon, PlayIcon, StopIcon, TrashIcon } from '../icons';

export interface SampleContainer {
  name: string;
  image: string;
  color: string;
  /** Has a published port, so Beacon offers "Open port in browser". */
  ports?: boolean;
  stopped?: boolean;
}

export const API_COLOR = '#5eead4';

export const SHOP_PROJECT: SampleContainer[] = [
  { name: 'shop-web', image: 'nginx:1.27-alpine', color: '#a855f7', ports: true },
  { name: 'shop-api', image: 'shop-api', color: API_COLOR, ports: true },
  { name: 'shop-postgres', image: 'postgres:16-alpine', color: '#60a5fa' },
  { name: 'shop-redis', image: 'redis:7-alpine', color: '#fb923c' },
];

interface SidebarGroupProps {
  name: string;
  color: string;
  containers: SampleContainer[];
  selected?: string;
}

/** One Compose project, as listed in the dashboard's containers sidebar. */
export default function SidebarGroup(props: SidebarGroupProps) {
  return (
    <div class="rounded-md bg-surface p-2">
      <div class="flex items-center gap-3 px-1 py-1.5 text-neutral-400">
        <LayersIcon size={20} color={props.color} />
        <span class="flex-1 truncate font-bold text-white">{props.name}</span>
        <StopIcon size={13} />
        <TrashIcon size={13} />
      </div>
      <div class="divide-y divide-line pl-3">
        {props.containers.map((container) => (
          <div
            class={[
              'flex items-center gap-2.5 rounded px-2 py-2.5 text-neutral-400',
              container.name === props.selected ? 'bg-raised' : '',
            ]}
          >
            <BoxIcon size={18} color={container.color} />
            <span class="min-w-0 flex-1 leading-tight">
              <span class="block truncate font-bold text-white">{container.name}</span>
              <span class="block truncate text-[11px] text-neutral-500">{container.image}</span>
            </span>
            {container.ports && !container.stopped ? <LinkIcon size={13} /> : null}
            {container.stopped ? <PlayIcon size={12} /> : <StopIcon size={12} />}
            <TrashIcon size={13} />
            <span class={['size-2 rounded-full', container.stopped ? 'bg-neutral-600' : 'bg-green-500']} />
          </div>
        ))}
      </div>
    </div>
  );
}
