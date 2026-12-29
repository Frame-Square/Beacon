import { For } from 'solid-js';

interface TabListProps<T extends string> {
  label: string;
  /** Prefix for the tab and panel ids; the panel must use `${idPrefix}-panel`. */
  idPrefix: string;
  tabs: ReadonlyArray<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}

export default function TabList<T extends string>(props: TabListProps<T>) {
  const onKeyDown = (event: KeyboardEvent & { currentTarget: HTMLElement }) => {
    const last = props.tabs.length - 1;
    const current = props.tabs.findIndex((tab) => tab.value === props.value);
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    props.onChange(props.tabs[next].value);
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={props.label} class="flex gap-1" onKeyDown={onKeyDown}>
      <For each={props.tabs}>
        {(tab) => (
          <button
            type="button"
            role="tab"
            id={`${props.idPrefix}-${tab.value}`}
            aria-selected={props.value === tab.value ? 'true' : 'false'}
            aria-controls={`${props.idPrefix}-panel`}
            tabindex={props.value === tab.value ? 0 : -1}
            onClick={() => props.onChange(tab.value)}
            class={[
              'rounded-full px-3 py-1.5 text-sm transition-colors sm:px-4',
              props.value === tab.value ? 'bg-raised text-ink' : 'text-muted hover:text-ink',
            ]}
          >
            {tab.label}
          </button>
        )}
      </For>
    </div>
  );
}
