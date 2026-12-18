import {useMemo, useState} from 'react';
import {MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId} from '../data/restaurantData';

type DietaryFilter = 'all' | 'vegetarian' | 'gluten-free' | 'chef-special';

const DIETARY_FILTERS: {id: DietaryFilter; label: string}[] = [
  {id: 'all', label: 'All Dishes'},
  {id: 'vegetarian', label: 'Vegetarian'},
  {id: 'gluten-free', label: 'Gluten-Free'},
  {id: 'chef-special', label: 'Chef’s Selection'},
];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('starters');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all');

  const currentCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory],
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (dietaryFilter === 'vegetarian') return Boolean(item.isVegetarian);
      if (dietaryFilter === 'gluten-free') return Boolean(item.isGlutenFree);
      if (dietaryFilter === 'chef-special') return Boolean(item.isChefSpecial);
      return true;
    });
  }, [activeCategory, dietaryFilter]);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#FAF6ED] text-[#13261C]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading & Dietary Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#13261C]/12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#7D5B18] tracking-wide mb-3">
              À La Carte &amp; Tasting Plates
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#13261C] text-balance">
              Seasonal menu crafted daily
            </h2>
          </div>

          {/* Interactive Dietary Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter menu by dietary preference"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F4EDE0] border border-[#13261C]/10 rounded-sm self-start lg:self-auto"
          >
            {DIETARY_FILTERS.map((filter) => {
              const isActive = dietaryFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setDietaryFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7625] ${
                    isActive
                      ? 'bg-[#13261C] text-[#FAF6ED]'
                      : 'text-[#273B30] hover:text-[#13261C] hover:bg-[#FAF6ED]/70'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu food categories"
          className="mt-8 flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`tabpanel-${category.id}`}
                id={`tab-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7625] ${
                  isSelected
                    ? 'bg-[#13261C] text-[#FAF6ED] border-[#13261C]'
                    : 'bg-transparent text-[#273B30] border-[#13261C]/15 hover:border-[#9E7625] hover:text-[#13261C]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Panel */}
        <div
          role="tabpanel"
          id={`tabpanel-${activeCategory}`}
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-8 bg-[#F4EDE0]/65 border border-[#13261C]/10 rounded-sm p-6 sm:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-[#13261C]/12">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#13261C]">
              {currentCategoryMeta.label}
            </h3>
            <p className="text-sm text-[#273B30]/85">{currentCategoryMeta.subtitle}</p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl text-[#13261C]">
                No dishes match this dietary filter in {currentCategoryMeta.label}.
              </p>
              <button
                type="button"
                onClick={() => setDietaryFilter('all')}
                className="mt-4 px-5 py-2.5 text-sm font-medium text-[#FAF6ED] bg-[#13261C] hover:bg-[#1B3629] rounded-sm transition-colors"
              >
                Show All {currentCategoryMeta.label}
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {filteredItems.map((item) => {
                const attributes: string[] = [item.region];
                if (item.isChefSpecial) attributes.push('Chef’s Selection');
                if (item.isVegan) attributes.push('Vegan');
                else if (item.isVegetarian) attributes.push('Vegetarian');
                if (item.isGlutenFree) attributes.push('Gluten-Free');

                return (
                  <div
                    key={item.id}
                    className="pb-6 border-b border-[#13261C]/10 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-display text-[1.4rem] font-semibold text-[#13261C] leading-snug">
                          {item.name}
                        </h4>
                        <span className="font-display text-xl font-semibold text-[#7D5B18] tabular-nums shrink-0">
                          ${item.price}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#273B30]">
                        {item.description}
                      </p>
                    </div>

                    {/* Clean unboxed metadata */}
                    <p className="mt-3 text-xs text-[#273B30]/75">
                      {attributes.join(' · ')}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Dietary Legend & Chef Tasting Footer */}
          <div className="mt-8 pt-6 border-t border-[#13261C]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#273B30]/85">
            <p>
              All dishes are prepared fresh to order. Please inform our kitchen of nut, dairy, or allium allergies when reserving.
            </p>
            <a
              href="#reserve"
              className="font-medium text-[#7D5B18] hover:text-[#13261C] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Inquire about our 7-course Tasting Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
