import { InfoIcon, MountIcon, PortIcon } from '../icons';
import Section from './section';

const ABOUT = [
  { label: 'Name:', value: '/shop-api' },
  { label: 'ID:', value: '...d81fb5670b2c' },
  { label: 'Image:', value: 'sha256:9c0feedb2ef5...bb39e3' },
  { label: 'Command:', value: 'docker-entrypoint.sh' },
  { label: 'State:', value: 'Running', class: 'text-green-500' },
  { label: 'Started At:', value: '29 Dec 2026, 2:02 pm' },
];

export default function InfoView() {
  return (
    <div class="space-y-1.5 p-1">
      <Section icon={<InfoIcon size={15} color="#3b82f6" />} title="About">
        <div class="mt-3 space-y-2 border-t border-line-strong pt-3">
          {ABOUT.map((row) => (
            <div class="flex justify-between gap-4">
              <span class="text-neutral-400">{row.label}</span>
              <span class={['truncate', row.class ?? 'text-white']}>{row.value}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section icon={<PortIcon size={15} color="#4ade80" />} title="Port Forwards">
        <div class="mt-3 grid grid-cols-3 gap-y-2 border-t border-line-strong pt-3">
          <span class="text-neutral-400">Host Port</span>
          <span class="text-center text-neutral-400">ContainerPort</span>
          <span class="text-right text-neutral-400">Protocol</span>
          <span class="text-blue-400">3000</span>
          <span class="text-center text-white">3000</span>
          <span class="text-right text-neutral-400">TCP</span>
        </div>
      </Section>
      <Section icon={<MountIcon size={15} color="#f43f5e" />} title="Mounts">
        <div class="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 border-t border-line-strong pt-3">
          <span class="text-neutral-400">Source</span>
          <span class="text-right text-neutral-400">Destination</span>
          <span class="truncate text-blue-400">/var/lib/docker/volumes/shop_uploads/_data</span>
          <span class="text-right text-white">/app/uploads</span>
        </div>
      </Section>
    </div>
  );
}
