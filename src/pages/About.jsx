import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import factsData from '../api/facts.json';
import dishesFactsData from '../api/dishesFacts.json';
import {
  cookbookCoverImage,
  curatedHighlights,
  editorialCraftImage,
  editorialPrepImage,
} from '../services/editorialAssets';
import { WhiskIcon } from '../components/UI/CulinaryIcons';

const About = memo(() => {
  return (
    <div className="bg-[var(--bg)] paper-grain text-[var(--ink)]">
      {/* Editorial Intro */}
      <section className="py-16 md:py-24 border-b border-[var(--border)]">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="inline-flex items-center gap-2 text-[0.875rem] font-semibold text-[var(--accent)]">
              <WhiskIcon className="w-4 h-4" />
              <span>About Whiskit!</span>
            </p>
            <h1 className="font-display font-medium tracking-[-0.03em] leading-[1.03] text-[clamp(2.5rem,5.2vw,4.4rem)]">
              Bringing the joy of cooking to every table.
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[1.0625rem] leading-[1.72] text-[var(--ink-secondary)]">
              Welcome to Whiskit!—an interactive digital cookbook crafted for curious cooks. We believe food is more than sustenance; it is craft, culture, and a way to connect across continents.
            </p>
          </div>
        </div>
      </section>

      {/* Story Spread */}
      <section className="py-16 md:py-26">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <figure className="lg:col-span-7 space-y-2.5">
            <div className="overflow-hidden rounded-[3px] aspect-[16/10] bg-[var(--surface)] border border-[var(--border)]">
              <img
                src={editorialCraftImage}
                alt="Artisan kitchen workbench with stoneware bowl, saffron, star anise, and fresh sage"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <figcaption className="text-[0.8125rem] font-display italic text-[var(--ink-muted)]">
              Plate 01 — Quiet prep on honed travertine before evening service
            </figcaption>
          </figure>

          <div className="lg:col-span-5 space-y-6 lg:pl-4">
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.12] text-[clamp(1.9rem,3vw,2.6rem)]">
              Our passion for global kitchens.
            </h2>
            <p className="text-[1.05rem] leading-[1.78] text-[var(--ink-secondary)] first-letter:font-display first-letter:text-[3.1rem] first-letter:float-left first-letter:leading-[0.85] first-letter:mr-2.5 first-letter:mt-1 first-letter:text-[var(--accent)]">
              Whether you are a seasoned cook or just starting your kitchen adventure, Whiskit! is built to guide and inspire every step. From quick weekday meals to slow weekend projects, our recipes meet every skill level and craving.
            </p>
            <p className="text-[1.02rem] leading-[1.72] text-[var(--ink-secondary)]">
              From bustling street food stalls across Asia to neighbourhood bakeries across Europe, we strive to capture the essence of each dish and share its story.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--surface)]">
                <img
                  src={editorialPrepImage}
                  alt="Fresh heirloom tomatoes, basil, sage, olive oil, and flaky sea salt"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--surface)]">
                <img
                  src={cookbookCoverImage}
                  alt="Mortar and pestle with star anise, chilies, rosemary, and flaky salt"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Culinary Highlights */}
      <section className="py-20 md:py-24 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="ed-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[var(--border-strong)]">
            <div>
              <p className="text-[0.875rem] font-semibold text-[var(--accent)] mb-2">
                Global Highlights
              </p>
              <h2 className="font-display font-medium tracking-[-0.025em] text-[clamp(1.9rem,3.4vw,2.75rem)]">
                Three iconic dishes to explore.
              </h2>
            </div>
            <NavLink to="/recipes" className="btn-secondary self-start sm:self-auto">
              <span>Explore Recipes</span>
              <ArrowRight className="w-4 h-4 btn-arrow" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-9">
            {curatedHighlights.map((dish) => (
              <article key={dish.name} className="group">
                <NavLink
                  to={`/recipes/${encodeURIComponent(dish.name)}`}
                  className="flex flex-col gap-4 h-full"
                >
                  <div className="overflow-hidden rounded-[3px] aspect-[4/3] bg-[var(--bg)]">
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
                    <h3 className="font-display text-[1.5rem] font-medium tracking-[-0.015em] group-hover:text-[var(--accent)] transition-colors">
                      {dish.name}
                    </h3>
                    <p className="text-[0.95rem] leading-[1.6] text-[var(--ink-secondary)]">
                      {dish.highlight}
                    </p>
                    <span className="mt-auto pt-2 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      <span>Open Recipe</span>
                      <ArrowRight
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

      {/* Margin Notes */}
      <section className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="ed-container grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[0.875rem] font-semibold text-[var(--olive-deep)]">
              Did You Know?
            </p>
            <h2 className="font-display font-medium tracking-[-0.025em] leading-[1.1] text-[clamp(1.85rem,3vw,2.5rem)]">
              Fascinating food facts.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {factsData.map((fact) => (
              <div key={fact.id} className="py-6 grid grid-cols-12 gap-4 items-baseline">
                <span className="col-span-2 sm:col-span-1 font-display italic text-[1.2rem] font-medium text-[var(--accent)] tabular-nums">
                  0{fact.id}
                </span>
                <p className="col-span-10 sm:col-span-11 text-[1.0625rem] leading-[1.68] text-[var(--ink)]">
                  {fact.fact}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* World Dish Archive */}
      <section id="archive" className="py-20 md:py-28">
        <div className="ed-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-[0.875rem] font-semibold text-[var(--accent)]">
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

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {dishesFactsData.map((dish, idx) => (
              <div
                key={dish.name}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 flex items-baseline gap-3">
                  <span className="font-display italic text-[0.95rem] font-medium text-[var(--accent)] tabular-nums shrink-0">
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
                <p className="md:col-span-6 text-[0.95rem] leading-[1.68] text-[var(--ink-secondary)]">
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