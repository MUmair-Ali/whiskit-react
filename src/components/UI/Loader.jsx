import { memo } from 'react';

const Loader = memo(() => {
  return (
    <div
      className="min-h-[60vh] w-full flex flex-col items-center justify-center gap-4 bg-transparent py-20"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-12 h-12">
        <span className="absolute inset-0 rounded-full border-2 border-[var(--hairline)]" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--saffron)] animate-spin" />
      </div>
      <span className="text-[0.875rem] font-medium text-[var(--ink-muted)] tracking-[0.02em]">
        Preparing recipes…
      </span>
    </div>
  );
});

export default Loader;
