const COLUMNS = 60;

interface GlowFieldProps {
  class?: string;
  /** Light height at the centre and at the edges, as a share of the field's height. */
  center: number;
  edge: number;
}

/** Warm light seen through ribbed glass: one gradient column per rib, each drifting on its own. */
export default function GlowField(props: GlowFieldProps) {
  return (
    <div class={['glow', props.class]} aria-hidden="true">
      {Array.from({ length: COLUMNS }, (_, i) => {
        const fromCenter = Math.abs((i + 0.5) / COLUMNS - 0.5) * 2;
        const ripple = 0.014 * Math.sin(i * 2.4) + 0.02 * Math.sin(i * 0.55);
        const height = props.center + (props.edge - props.center) * fromCenter ** 2 + ripple;
        return (
          <span
            class="glow-rib"
            style={{
              height: `${(height * 100).toFixed(1)}%`,
              'animation-duration': `${6 + ((i * 7) % 5)}s`,
              'animation-delay': `${-((i * 13) % 11)}s`,
            }}
          />
        );
      })}
    </div>
  );
}
