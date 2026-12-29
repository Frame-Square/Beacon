import type { JSX } from '@solidjs/web/jsx-runtime';

interface SectionProps {
  icon: JSX.Element;
  title: string;
  action?: JSX.Element;
  children: JSX.Element;
}

/** Titled card used on the dashboard's detail tabs. */
export default function Section(props: SectionProps) {
  return (
    <div class="rounded bg-surface px-3 py-3">
      <div class="flex items-center gap-3">
        {props.icon}
        <span class="flex-1 text-[15px] font-bold text-white">{props.title}</span>
        {props.action}
      </div>
      {props.children}
    </div>
  );
}
