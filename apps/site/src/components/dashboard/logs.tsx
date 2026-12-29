import { For } from 'solid-js';
import { createTicker, prefersReducedMotion } from '../../motion';

type Level = 'info' | 'warn' | 'error';

interface LogLine {
  index: number;
  time: string;
  level: Level;
  message: string;
}

/* Level colours match apps/web/src/modules/containers/components/containerLogs.tsx. */
const LEVELS: Record<Level, { bar: string; text: string }> = {
  info: { bar: 'bg-[#10b981]', text: 'text-neutral-200' },
  warn: { bar: 'bg-[#f59e0b]', text: 'text-[#fbbf24]' },
  error: { bar: 'bg-[#ef4444]', text: 'text-[#f87171]' },
};

const SCRIPT: ReadonlyArray<[time: string, level: Level, message: string]> = [
  ['14:02:07', 'info', 'listening on http://0.0.0.0:3000'],
  ['14:02:07', 'info', 'connected to postgres at shop-postgres:5432'],
  ['14:02:07', 'info', 'connected to redis at shop-redis:6379'],
  ['14:02:15', 'info', 'GET /products 200 14ms'],
  ['14:02:16', 'info', 'GET /products/1184 200 6ms'],
  ['14:02:21', 'info', 'POST /cart 201 11ms'],
  ['14:02:24', 'warn', 'slow query on orders took 812ms'],
  ['14:02:24', 'info', 'GET /orders 200 826ms'],
  ['14:02:31', 'error', 'redis: connection refused at shop-redis:6379'],
  ['14:02:31', 'warn', 'cache unavailable, reading from postgres'],
  ['14:02:32', 'info', 'GET /products 200 48ms'],
  ['14:02:36', 'info', 'redis: reconnected after 2 attempts'],
  ['14:02:38', 'info', 'GET /products 200 9ms'],
  ['14:02:41', 'info', 'POST /checkout 201 132ms'],
  ['14:02:44', 'info', 'GET /orders/5521 200 12ms'],
  ['14:02:49', 'info', 'GET /products 200 8ms'],
  ['14:02:52', 'info', 'POST /cart 201 10ms'],
  ['14:02:58', 'warn', 'rate limit reached for 172.18.0.1'],
  ['14:03:02', 'info', 'GET /products/2087 200 7ms'],
  ['14:03:05', 'info', 'GET /healthz 200 1ms'],
  ['14:03:09', 'info', 'GET /products 200 8ms'],
  ['14:03:12', 'info', 'POST /checkout 201 118ms'],
  ['14:03:16', 'info', 'GET /orders/5522 200 11ms'],
  ['14:03:21', 'warn', 'slow query on products took 540ms'],
  ['14:03:21', 'info', 'GET /products?page=4 200 552ms'],
  ['14:03:27', 'info', 'GET /products/1184 200 6ms'],
  ['14:03:30', 'info', 'POST /cart 201 9ms'],
  ['14:03:35', 'info', 'GET /healthz 200 1ms'],
];

const LINES: LogLine[] = SCRIPT.map(([time, level, message], i) => ({
  index: i + 1,
  time,
  level,
  message: `[${level}] ${message}`,
}));

/* Enough to fill each window before new lines start to arrive. */
const INITIAL_LINES = 20;
const INITIAL_LINES_COMPACT = 13;
const LINE_INTERVAL_MS = 1400;

/** `compact` hides the date, for windows too narrow to fit it. */
export default function LogsView(props: { compact?: boolean; paused?: boolean }) {
  const initialLines = props.compact ? INITIAL_LINES_COMPACT : INITIAL_LINES;
  const { tick, ref } = createTicker(LINE_INTERVAL_MS, LINES.length - initialLines, () => !props.paused);
  const count = () => (prefersReducedMotion() ? LINES.length : initialLines + tick());

  return (
    <div ref={ref} class="absolute inset-0 flex flex-col justify-end p-2 sm:p-3">
      <For each={LINES.slice(0, count())}>
        {(line) => (
          <div class={['flex shrink-0 items-start py-1 leading-snug', line.index > initialLines ? 'log-new' : '']}>
            <span class="hidden w-8 shrink-0 pr-2 text-right text-xs text-neutral-500 tabular-nums sm:block">
              {line.index}.
            </span>
            <span class="shrink-0 rounded border border-green-500/40 bg-green-500/10 px-1.5 text-[11px] font-medium tracking-wider text-green-400">
              STDOUT
            </span>
            <span class="ml-2 hidden shrink-0 text-xs text-neutral-500 tabular-nums sm:block">
              <span class={props.compact ? 'hidden' : 'hidden xl:inline'}>29/12/2026 </span>
              {line.time}
            </span>
            <span class={['mx-2.5 min-h-[18px] w-0.5 shrink-0 self-stretch rounded-full', LEVELS[line.level].bar]} />
            <span class={['min-w-0 break-words', LEVELS[line.level].text]}>{line.message}</span>
          </div>
        )}
      </For>
    </div>
  );
}
