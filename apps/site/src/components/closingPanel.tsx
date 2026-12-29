import { LINKS } from '../links';
import GlowField from './glowField';

export default function ClosingPanel() {
  return (
    <section aria-labelledby="closing-title" class="border-t border-line p-3 sm:p-10">
      <div class="relative isolate overflow-hidden rounded-3xl border border-line px-5 pt-16 pb-44 text-center sm:pt-24 sm:pb-56" data-reveal="scale">
        <GlowField class="-z-10" center={0.56} edge={0.9} />
        <h2 id="closing-title" class="heading mx-auto max-w-[20ch]">
          Point Beacon at your Docker socket
        </h2>
        <p class="mx-auto mt-5 max-w-[30rem] text-lg leading-relaxed text-neutral-300">
          One command to start, one container to remove if you change your mind.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#quickstart" class="button-primary">Get started</a>
          <a href={LINKS.docs} target="_blank" rel="noopener" class="button-glass">Read the docs</a>
        </div>
      </div>
    </section>
  );
}
