import { useRef } from 'react';
import { createDoublePressGate } from './doublePress';

/** Mount as the final footer control in each mode. No URL, storage or navigation changes. */
export default function SecretModeSwitch({ active, onToggle }: { active: boolean; onToggle: () => void }) {
  const gate = useRef<ReturnType<typeof createDoublePressGate> | null>(null);
  if (gate.current === null) gate.current = createDoublePressGate(600);
  return (
    <button
      type="button"
      aria-label={active ? 'Return to original display' : 'Alternate display'}
      aria-pressed={active}
      data-testid="secret-mode-switch"
      onBlur={() => gate.current?.reset()}
      onKeyDown={(event) => { if (event.repeat) event.preventDefault(); }}
      // event.timeStamp is when the press happened, not when a busy main thread got to it.
      onClick={(event) => { if (gate.current?.press(event.timeStamp)) onToggle(); }}
      className="mx-auto mt-4 flex h-11 w-11 items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current touch-manipulation"
    >
      <span aria-hidden="true" className="relative block h-3.5 w-7 rounded-full border border-current opacity-50">
        <span className={`absolute top-0.5 h-2 w-2 rounded-full bg-current transition-transform motion-reduce:transition-none ${active ? 'translate-x-3.5' : 'translate-x-0.5'}`} />
      </span>
    </button>
  );
}
