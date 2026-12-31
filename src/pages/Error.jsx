import { memo } from 'react';
import { NavLink, useRouteError } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const Error = memo(() => {
  const error = useRouteError();

  return (
    <div className="min-h-[82vh] bg-[var(--bg)] text-[var(--ink)] flex items-center justify-center px-6 py-24">
      <div className="max-w-lg text-center space-y-6">
        <p className="text-[0.8125rem] font-semibold tracking-[0.12em] uppercase text-[var(--accent)] tabular-nums">
          Error {error?.status || '404'}
        </p>
        <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2.5rem,5vw,4.1rem)]">
          This page could not be found.
        </h1>
        <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)]">
          {error?.statusText ||
            'The page you are looking for may have moved or does not exist.'}
        </p>
        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <NavLink to="/" className="btn-primary">
            <FiArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </NavLink>
          <NavLink to="/recipes" className="btn-secondary">
            <span>Browse Recipes</span>
          </NavLink>
        </div>
      </div>
    </div>
  );
});

export default Error;
