import { createSignal, For } from 'solid-js';
import TabList from './tabList';

type Method = 'docker' | 'compose' | 'source';

const METHODS: ReadonlyArray<{ value: Method; label: string }> = [
  { value: 'docker', label: 'Docker' },
  { value: 'compose', label: 'Compose' },
  { value: 'source', label: 'Source' },
];

const SNIPPETS: Record<Method, string> = {
  docker: `docker run -d \\
  --name beacon \\
  -p 8000:8000 \\
  -v /var/run/docker.sock:/var/run/docker.sock \\
  ssshashank/beacon:latest`,
  compose: `services:
  beacon:
    image: ssshashank/beacon:latest
    container_name: beacon
    ports:
      - "8000:8000"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
    restart: unless-stopped`,
  source: `git clone https://github.com/ssshashank/Beacon.git
cd Beacon
just prod-up`,
};

/* Defaults from the Dockerfile and apps/server/src/global/config.rs. */
const SETTINGS = [
  { name: 'BEACON_PORT', value: '8000', about: 'Port the server listens on' },
  { name: 'BEACON_HOST', value: '0.0.0.0', about: 'Network interface to bind to' },
  { name: 'BEACON_DOCKER_SOCKET', value: '/var/run/docker.sock', about: 'Path to the Docker socket' },
  { name: 'BEACON_DOCKER_API_VERSION', value: 'v1.51', about: 'Docker Engine API version to use' },
];

const COPIED_MS = 2000;

export default function QuickStart() {
  const [method, setMethod] = createSignal<Method>('docker');
  const [copyLabel, setCopyLabel] = createSignal('Copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[method()]);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Copy failed');
    }
    setTimeout(() => setCopyLabel('Copy'), COPIED_MS);
  };

  return (
    <section
      id="quickstart"
      aria-labelledby="quickstart-title"
      class="grid gap-12 border-t border-line px-5 py-20 sm:px-10 sm:py-32 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
    >
      <div data-reveal>
        <h2 id="quickstart-title" class="heading">
          Start with one command
        </h2>
        <p class="mt-5 max-w-[28rem] text-lg leading-relaxed text-muted">
          Run it on any machine with Docker, then open{' '}
          <a
            href="http://localhost:8000"
            target="_blank"
            rel="noopener"
            class="text-ink underline decoration-accent underline-offset-4"
          >
            localhost:8000
          </a>
          . There is nothing to configure first.
        </p>
      </div>
      <div data-reveal class="min-w-0 self-start overflow-hidden rounded-2xl border border-line bg-[#111113]">
        <div class="flex items-center justify-between border-b border-line p-2">
          <TabList label="Install method" idPrefix="install" tabs={METHODS} value={method()} onChange={setMethod} />
          <button
            type="button"
            onClick={copy}
            class="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink sm:px-4"
          >
            <span aria-live="polite">{copyLabel()}</span>
          </button>
        </div>
        <div
          id="install-panel"
          role="tabpanel"
          aria-labelledby={`install-${method()}`}
          tabindex="0"
          class="min-h-[13rem] overflow-x-auto p-5 font-mono text-[13px] leading-7 -outline-offset-2 sm:p-6 sm:text-sm sm:leading-7"
        >
          {/* Recreated for each method so the snippet fades in. */}
          <For each={[method()]}>
            {(current) => <pre class="fade-in"><code>{SNIPPETS[current]}</code></pre>}
          </For>
        </div>
      </div>
      <div class="lg:col-span-2" data-reveal>
        <h3 class="text-xl font-medium tracking-tight">Change the defaults if you need to</h3>
        <dl class="mt-6 border-t border-line">
          {SETTINGS.map((setting) => (
            <div class="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[1.2fr_1fr_1.2fr]">
              <dt class="font-mono text-sm break-all">{setting.name}</dt>
              <dd class="font-mono text-sm break-all text-orange-300">{setting.value}</dd>
              <dd class="text-sm text-muted">{setting.about}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
