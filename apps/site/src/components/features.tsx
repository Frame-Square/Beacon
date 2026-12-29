import type { JSX } from '@solidjs/web/jsx-runtime';
import SidebarGroup, { SHOP_PROJECT } from './dashboard/sidebarGroup';
import { ChevronIcon, FileIcon, FolderIcon, LayersIcon } from './icons';

const FILES: ReadonlyArray<{ name: string; size: string; depth: number; open?: boolean; folder?: boolean; selected?: boolean }> = [
  { name: 'app', size: '4 kB', depth: 0, folder: true, open: true },
  { name: 'config', size: '4 kB', depth: 1, folder: true, open: true },
  { name: 'cache.yml', size: '148 B', depth: 2, selected: true },
  { name: 'server.yml', size: '212 B', depth: 2 },
  { name: 'dist', size: '4 kB', depth: 1, folder: true },
  { name: 'package.json', size: '1.2 kB', depth: 1 },
  { name: 'bin', size: '7 B', depth: 0, folder: true },
  { name: 'etc', size: '4 kB', depth: 0, folder: true },
];

const PREVIEW: ReadonlyArray<[key: string, value: string]> = [
  ['cache:', ''],
  ['  host:', ' shop-redis'],
  ['  port:', ' 6379'],
  ['  ttl:', ' 300'],
  ['  retry:', ''],
  ['    attempts:', ' 5'],
  ['    delay:', ' 2s'],
];

function FilesVisual() {
  return (
    <div class="overflow-hidden rounded-lg border border-line bg-surface">
      <div class="flex items-center gap-2.5 border-b border-line px-4 py-3">
        <FileIcon size={15} color="#facc15" />
        <span class="font-bold text-white">Files</span>
      </div>
      <div class="grid sm:grid-cols-[1.1fr_1fr]">
        <div class="py-2">
          {FILES.map((file) => (
            <div
              class={['flex items-center gap-2 py-1.5 pr-4', file.selected ? 'bg-raised' : '']}
              style={{ 'padding-left': `${16 + file.depth * 18}px` }}
            >
              {file.folder ? (
                <ChevronIcon size={12} class={file.open ? 'rotate-90 text-neutral-500' : 'text-neutral-500'} />
              ) : (
                <span class="w-3" />
              )}
              {file.folder ? <FolderIcon size={15} color="#60a5fa" /> : <FileIcon size={14} color="#a1a1aa" />}
              <span class="flex-1 truncate text-neutral-100">{file.name}</span>
              <span class="text-xs text-neutral-500">{file.size}</span>
            </div>
          ))}
        </div>
        <pre class="hidden border-l border-line bg-base p-4 leading-7 sm:block">
          {PREVIEW.map(([key, value]) => (
            <div>
              <span class="text-sky-300">{key}</span>
              <span class="text-orange-300">{value}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}

function ComposeVisual() {
  return (
    <div class="mx-auto max-w-sm rounded-lg border border-line bg-surface p-1">
      <SidebarGroup
        name="shop"
        color="#facc15"
        containers={SHOP_PROJECT.map((c) => (c.name === 'shop-api' ? { ...c, stopped: true } : c))}
        selected="shop-api"
      />
    </div>
  );
}

interface FeatureCardProps {
  visual: JSX.Element;
  icon: JSX.Element;
  title: string;
  children: JSX.Element;
}

function FeatureCard(props: FeatureCardProps) {
  return (
    <article data-reveal class="card-glow flex flex-col overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-[#111113] to-base">
      <div aria-hidden="true" class="fade-b h-72 overflow-hidden px-5 pt-8 font-mono text-[13px] select-none sm:h-80 sm:px-8 sm:pt-10">
        {props.visual}
      </div>
      <div class="px-5 pt-4 pb-8 sm:px-8 sm:pb-10">
        {props.icon}
        <h3 class="mt-4 text-xl font-medium tracking-tight">{props.title}</h3>
        <p class="mt-2 max-w-[42ch] leading-relaxed text-muted">{props.children}</p>
      </div>
    </article>
  );
}

export default function Features() {
  return (
    <section aria-labelledby="features-title" class="border-t border-line px-5 py-20 sm:px-10 sm:py-32">
      <h2 data-reveal id="features-title" class="heading max-w-[30ch]">
        Find the problem, then fix it
      </h2>
      <p data-reveal class="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted">
        The log line tells you what broke. From the same page you can check the config file and stop
        or start the container, without opening a terminal.
      </p>
      <div class="mt-12 grid gap-5 sm:mt-16 lg:grid-cols-2">
        <FeatureCard
          visual={<FilesVisual />}
          icon={<FolderIcon size={22} class="text-ink" />}
          title="Look inside a container"
        >
          Browse the filesystem of a running container and preview files with syntax highlighting.
          Previews are read-only.
        </FeatureCard>
        <FeatureCard
          visual={<ComposeVisual />}
          icon={<LayersIcon size={22} class="text-ink" />}
          title="Control a whole Compose project"
        >
          Start, stop or delete one container or the full project. The list follows Docker events,
          so changes made elsewhere show up by themselves.
        </FeatureCard>
      </div>
    </section>
  );
}
