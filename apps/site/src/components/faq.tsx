import type { JSX } from '@solidjs/web/jsx-runtime';
import { LINKS } from '../links';
import { PlusIcon } from './icons';

const Code = (props: { children: string }) => (
  <code class="rounded bg-raised px-1.5 py-0.5 text-[0.92em] break-words text-ink">{props.children}</code>
);

const FAQS: ReadonlyArray<{ question: string; answer: () => JSX.Element }> = [
  {
    question: 'What access does Beacon need?',
    answer: () => (
      <>
        It needs the Docker socket, <Code>/var/run/docker.sock</Code>. That gives it full control of
        Docker on that machine, which is how it can start, stop and delete containers as well as
        read them.
      </>
    ),
  },
  {
    question: 'Does it have a login?',
    answer: () => (
      <>
        No. Anyone who can reach the port can control your containers, so keep it on a trusted
        network. To limit it to your own machine, publish the port as{' '}
        <Code>127.0.0.1:8000:8000</Code>. To share it, put it behind a reverse proxy that handles
        sign-in.
      </>
    ),
  },
  {
    question: 'Does it work behind a reverse proxy?',
    answer: () => (
      <>
        Yes, with Nginx, Traefik, Caddy or similar. Give it its own domain or subdomain. The
        dashboard and its API share one origin, so there is no CORS to set up.
      </>
    ),
  },
  {
    question: 'Does Beacon store anything?',
    answer: () => (
      <>
        Only the hosts you add, in an encrypted file. Everything else is read from Docker as you
        browse, so there is no database. To keep your hosts when you replace the container, mount a
        volume at <Code>/app/.runtime</Code>.
      </>
    ),
  },
  {
    question: 'Can I connect to a remote host over SSH?',
    answer: () => (
      <>
        Yes, when you run Beacon from source on a machine that has an <Code>ssh</Code> client. The
        published image doesn’t include one, so use TCP with TLS there.
      </>
    ),
  },
  {
    question: 'Is it free and open source?',
    answer: () => (
      <>
        Yes. The code is on{' '}
        <a href={LINKS.github} target="_blank" rel="noopener" class="text-ink underline decoration-accent underline-offset-4">
          GitHub
        </a>
        , and you can use, change and self-host it under its{' '}
        <a href={LINKS.license} target="_blank" rel="noopener" class="text-ink underline decoration-accent underline-offset-4">
          license
        </a>
        .
      </>
    ),
  },
];

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      class="grid gap-10 border-t border-line px-5 py-20 sm:px-10 sm:py-32 lg:grid-cols-[1fr_1.35fr] lg:gap-16"
    >
      <h2 data-reveal id="faq-title" class="heading">
        Questions
      </h2>
      <div data-reveal class="divide-y divide-line border-y border-line">
        {FAQS.map((faq, index) => (
          <details class="faq-item" name="faq" open={index === 0}>
            <summary class="flex list-none items-center justify-between gap-6 py-5 text-lg font-medium tracking-tight">
              {faq.question}
              <PlusIcon size={18} class="faq-icon text-faint transition-[rotate] duration-200" />
            </summary>
            <p class="max-w-[60ch] pb-6 leading-relaxed text-muted">{faq.answer()}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
