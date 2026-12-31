import { memo } from 'react';

const Loader = memo(({ label = 'Preparing recipes…' }) => {
  return (
    <div
      className="min-h-[48vh] w-full flex flex-col items-center justify-center gap-5 py-16"
      role="status"
      aria-live="polite"
    >
      <svg
        viewBox="0 0 64 64"
        className="w-11 h-11 ed-stir-ring"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r="25"
          fill="none"
          stroke="#e4e1d8"
          strokeWidth="1.5"
        />
        <path
          d="M32 7 A25 25 0 0 1 57 32"
          fill="none"
          stroke="#b85c38"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[0.875rem] font-medium text-[var(--ink-secondary)] tracking-[0.02em]">
        {label}
      </span>
    </div>
  );
});

export default Loader;
