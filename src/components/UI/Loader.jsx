import { memo } from 'react';
import { CookingPotIcon } from './CulinaryIcons';

const Loader = memo(({ label = 'Preparing recipes…' }) => {
  return (
    <div
      className="min-h-[48vh] w-full flex flex-col items-center justify-center gap-5 py-16"
      role="status"
      aria-live="polite"
    >
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full ed-stir-ring" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r="27"
            fill="none"
            stroke="#e4ded2"
            strokeWidth="1.5"
          />
          <path
            d="M32 5 A27 27 0 0 1 59 32"
            fill="none"
            stroke="#a64f32"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <CookingPotIcon className="w-5 h-5 text-[var(--ink)]" />
      </div>
      <span className="text-[0.9rem] font-medium text-[var(--ink-secondary)]">
        {label}
      </span>
    </div>
  );
});

export default Loader;
