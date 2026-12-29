import { LINKS } from '../links';

const ENDPOINTS: ReadonlyArray<{ method: 'GET' | 'POST'; path: string; live?: boolean }> = [
  { method: 'GET', path: '/containers/getAllContainers' },
  { method: 'GET', path: '/containers/getContainerLogs/{id}', live: true },
  { method: 'GET', path: '/events/streamEvents', live: true },
  { method: 'POST', path: '/containers/stop/{id}' },
  { method: 'GET', path: '/images/getAllImages' },
  { method: 'GET', path: '/volumes/getAllVolumes' },
];

export default function Api() {
  return (
    <section
      id="api"
      aria-labelledby="api-title"
      class="grid grid-cols-1 items-center gap-12 border-t border-line px-5 py-20 sm:px-10 sm:py-32 lg:grid-cols-[1.2fr_1fr] lg:gap-20"
    >
      <div class="order-2 min-w-0 lg:order-none" data-reveal>
        <div class="fade-b overflow-hidden rounded-xl border border-line-strong bg-surface pb-8 font-mono text-[13px]">
          <p class="border-b border-line px-4 py-3.5 text-neutral-400 sm:px-5">
            localhost:8000<span class="text-ink">/api/v1</span>
          </p>
          <ul>
            {ENDPOINTS.map((endpoint) => (
              <li class="flex items-center gap-3 border-b border-line px-4 py-3.5 sm:gap-4 sm:px-5">
                <span class={['w-9 shrink-0 font-bold', endpoint.method === 'GET' ? 'text-emerald-400' : 'text-orange-400']}>
                  {endpoint.method}
                </span>
                <span class="min-w-0 flex-1 break-all text-neutral-200">{endpoint.path}</span>
                {endpoint.live ? (
                  <span class="flex shrink-0 items-center gap-1.5 text-xs text-neutral-400">
                    <span class="pulse size-1.5 rounded-full bg-accent" />
                    stream
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div data-reveal>
        <h2 id="api-title" class="heading heading-fade max-w-[15ch]">
          Script it with the same API
        </h2>
        <p class="mt-5 max-w-[28rem] text-lg leading-relaxed text-muted">
          Everything on the dashboard comes from a plain HTTP API. Lists and actions return JSON.
          Logs, stats and Docker events arrive as Server-Sent Events.
        </p>
        <a href={LINKS.api} target="_blank" rel="noopener" class="button-outline mt-7">
          API overview
        </a>
      </div>
    </section>
  );
}
