import { createSignal } from 'solid-js';

const RESET_MS = 2000;

export default function CopyButton(props: { text: string; class?: string }) {
  const [label, setLabel] = createSignal('Copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(props.text);
      setLabel('Copied');
    } catch {
      setLabel('Copy failed');
    }
    setTimeout(() => setLabel('Copy'), RESET_MS);
  };

  return (
    <button type="button" onClick={copy} class={['shrink-0 text-sm transition-colors', props.class]}>
      <span aria-live="polite">{label()}</span>
    </button>
  );
}
