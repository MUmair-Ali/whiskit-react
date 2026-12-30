import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import factsData from '../api/facts.json';
import dishesFactsData from '../api/dishesFacts.json';
import { curatedHighlights, editorialCraftImage } from '../services/editorialAssets';

const About = memo(() => {
  return (
    <div className="pt-[72px] bg-[var(--canvas)] text-[var(--ink)]">
      {/* Editorial Intro */}
      <section className="py-20 md:py-28 border-b border-[var(--hairline)]">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)]">About WhiskIt</p>
            <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.06] text-[clamp(2.5rem,5vw,4.25rem)]">
              Bringing the joy of cooking to every home.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-muted)]">
              Welcome to WhiskIt—your destination for culinary inspiration and reliable recipes. We believe food is more than sustenance; it is craft, culture, and a way to connect with the world.
            </p>
          </div>
        </div>
      </section>

      {/* Full-bleed craft photograph + narrative */}
      <section className="py-20 md:py-28">
        <div className="editorial-container space-y-16">
          <div className="overflow-hidden rounded-[6px] aspect-[16/9] bg-[var(--surface)]">
            <img
              src={editorialCraftImage}
              alt="Artisan kitchen workspace with stoneware bowl, saffron, star anise, and fresh sage"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.12] text-[clamp(1.85rem,3vw,2.6rem)]">
                Our passion for global kitchens.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-[1.0625rem] leading-[1.75] text-[var(--ink-muted)] max-w-[62ch]">
              <p>
                Whether you are a seasoned chef or just starting your kitchen adventure, WhiskIt is built to guide and inspire every step. From quick weekday meals to indulgent weekend treats, our curated recipes meet every skill level and craving.
              </p>
              <p>
                From the bustling street food stalls of Asia to the quiet cafes of Europe, we strive to capture the essence of each dish and share its story. Whether you are planning a quick weeknight dinner or an elaborate feast, WhiskIt is here to guide you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Highlights */}
      <section className="py-20 md:py-24 bg-[var(--surface)] border-y border-[var(--hairline)]">
        <div className="editorial-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-[var(--hairline)]">
            <div>
              <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)] mb-2">
                Global Culinary Highlights
              </p>
              <h2 className="font-display font-medium tracking-[-0.025em] text-[clamp(1.9rem,3.4vw,2.75rem)]">
                Three iconic dishes to explore.
              </h2>
            </div>
            <NavLink
              to="/recipes"
              className="editorial-btn-secondary self-start sm:self-auto"
            >
              <span>Explore Recipes</span>
              <FiArrowRight className="w-4 h-4" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {curatedHighlights.map((dish) => (
              <article key={dish.name} className="group">
                <NavLink
                  to={`/recipes/${encodeURIComponent(dish.name)}`}
                  className="flex flex-col gap-4 h-full"
                >
                  <div className="overflow-hidden rounded-[6px] aspect-[4/3] bg-[var(--canvas)]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-2 flex-1 flex flex-col">
                    <p className="text-[0.8125rem] text-[var(--ink-muted)]">
                      <span>{dish.origin}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{dish.category}</span>
                    </p>
                    <h3 className="font-display text-[1.5rem] font-medium tracking-[-0.015em] group-hover:text-[var(--saffron-deep)] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-[0.95rem] leading-[1.6] text-[var(--ink-muted)]">
                      {dish.highlight}
                    </p>
                    <span className="mt-auto pt-2 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--ink)] group-hover:text-[var(--saffron-deep)] transition-colors">
                      <span>View Recipe</span>
                      <FiArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </NavLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Food Facts Index */}
      <section className="py-20 md:py-28 border-b border-[var(--hairline)]">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[0.875rem] font-medium text-[var(--sage)] mb-3">
              Did You Know?
            </p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3vw,2.5rem)]">
              Fascinating food facts.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--hairline)] border-t border-[var(--hairline)] lg:border-t-0">
            {factsData.map((fact) => (
              <div key={fact.id} className="py-6 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-2 sm:col-span-1 font-display text-[1.125rem] font-medium text-[var(--saffron-deep)] tabular-nums">
                  0{fact.id}
                </span>
                <p className="col-span-10 sm:col-span-11 text-[1.0625rem] leading-[1.65] text-[var(--ink)]">
                  {fact.fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Dish Archive — preserved from src/api/dishesFacts.json */}
      <section className="py-20 md:py-28">
        <div className="editorial-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-[0.875rem] font-medium text-[var(--saffron-deep)]">
                World Dish Archive
              </p>
              <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3.2vw,2.75rem)]">
                Ten dishes and their origins.
              </h2>
            </div>
            <p className="text-[0.9375rem] text-[var(--ink-muted)] tabular-nums">
              {dishesFactsData.length} documented dishes
            </p>
          </div>

          <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
            {dishesFactsData.map((dish, idx) => (
              <div
                key={dish.name}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="text-[0.8125rem] font-medium text-[var(--saffron-deep)] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-[1.25rem] font-medium tracking-[-0.01em] text-[var(--ink)]">
                    {dish.name}
                  </h3>
                </div>
                <p className="md:col-span-3 text-[0.875rem] text-[var(--ink-muted)]">
                  <span>{dish.origin}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{dish.category}</span>
                </p>
                <p className="md:col-span-6 text-[0.95rem] leading-[1.65] text-[var(--ink-muted)]">
                  {dish.fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
});

export default About;