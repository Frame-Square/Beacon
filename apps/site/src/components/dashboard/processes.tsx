import { CpuIcon } from '../icons';
import Section from './section';

const PROCESSES = [
  { user: 'node', pid: 3295, ppid: 3271, cpu: '0.4', start: '14:02', time: '00:00:02', command: 'node dist/server.js' },
  { user: 'node', pid: 3341, ppid: 3295, cpu: '3.1', start: '14:02', time: '00:00:11', command: 'node dist/worker.js --queue=orders' },
  { user: 'node', pid: 3342, ppid: 3295, cpu: '0.2', start: '14:02', time: '00:00:01', command: 'node dist/worker.js --queue=email' },
];

export default function ProcessesView() {
  return (
    <div class="p-1">
      <Section icon={<CpuIcon size={15} color="#3b82f6" />} title="Processes">
        <table class="mt-3 w-full border-t border-line-strong text-left text-xs [&_td]:py-2.5 [&_td]:pr-3 [&_th]:py-2.5 [&_th]:pr-3 [&_th]:font-normal">
          <thead class="text-neutral-400">
            <tr>
              <th>User</th>
              <th>Pid</th>
              <th class="hidden sm:table-cell">Ppid</th>
              <th>%CPU</th>
              <th class="hidden xl:table-cell">Start</th>
              <th class="hidden sm:table-cell">Time</th>
              <th>Command</th>
            </tr>
          </thead>
          <tbody class="text-neutral-200">
            {PROCESSES.map((process) => (
              <tr class="border-t border-line">
                <td>{process.user}</td>
                <td>{process.pid}</td>
                <td class="hidden sm:table-cell">{process.ppid}</td>
                <td class="text-blue-400">{process.cpu}</td>
                <td class="hidden xl:table-cell">{process.start}</td>
                <td class="hidden sm:table-cell">{process.time}</td>
                <td>{process.command}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </div>
  );
}
