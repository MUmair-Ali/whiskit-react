// Cohesive Whiskit! culinary icon language (1.6px uniform stroke matching Lucide)
export const WhiskIcon = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path d="M5 19l4.5-4.5" />
    <path d="M9.5 14.5c2.2-5.4 6.1-10 8.5-9.5 1 .2 1.2 1.4.4 3.1-1.3 2.7-4.8 6-8.9 6.4z" />
    <path d="M9.5 14.5c1.5-4.1 5.2-8.2 7.8-7.4 1.3.4 1.2 2.4-1.3 4.8-1.9 1.8-4.5 2.7-6.5 2.6z" />
    <path d="M9.5 14.5L18.4 5.6" />
  </svg>
);

export const CookingPotIcon = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path d="M4 11h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6z" />
    <path d="M2 11h2" />
    <path d="M20 11h2" />
    <path d="M9 7c0-1.5 1-2.5 1-3.5" />
    <path d="M13 7c0-1.5 1-2.5 1-3.5" />
    <path d="M17 7c0-1.2.6-2 .6-2.8" />
  </svg>
);

export const RecipeBookIcon = ({ className = 'w-5 h-5', open = false, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    {open ? (
      <>
        <path d="M2 6a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4a2 2 0 0 1-2-2V6z" />
        <path d="M22 6a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H20a2 2 0 0 0 2-2V6z" />
      </>
    ) : (
      <>
        <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22V4.5z" />
        <path d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19" />
        <path d="M12.5 2v6l1.75-1.25L16 8V2" />
      </>
    )}
  </svg>
);

export const FryingPanIcon = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <circle cx="9.5" cy="12" r="6" />
    <circle cx="9.5" cy="12" r="3" opacity="0.55" />
    <path d="M15.2 12H22" />
  </svg>
);

export const ChefKnifeIcon = ({ className = 'w-5 h-5', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path d="M4 19l5.5-5.5" />
    <path d="M9.5 13.5L19.5 3.5c1.5 3.5.5 8.5-3.5 12l-6.5-2z" />
  </svg>
);

export const SteamWispIcon = ({ className = 'w-6 h-7', ...props }) => (
  <svg
    viewBox="0 0 28 30"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.45"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path className="ed-steam-1" d="M8 24c-2.2-5 2-9.5 0-15" />
    <path className="ed-steam-2" d="M14 26c-2.2-5.5 2-10 0-17" />
    <path className="ed-steam-3" d="M20 24c-2.2-5 2-9.5 0-15" />
  </svg>
);

export const BookmarkRibbonIcon = ({ className = 'w-4 h-6', ...props }) => (
  <svg
    viewBox="0 0 16 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
    {...props}
  >
    <path d="M0 0h16v24l-8-5.2L0 24V0z" />
  </svg>
);
