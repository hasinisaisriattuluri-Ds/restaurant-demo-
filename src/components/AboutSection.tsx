import {IMAGES} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

const CULINARY_PILLARS = [
  {
    index: '01.',
    title: 'Single-Origin Whole Spices',
    detail:
      'Green Idukki cardamom, Tellicherry black pepper, and Kashmiri saffron are toasted dry in hammered brass pans each morning before grinding.',
  },
  {
    index: '02.',
    title: '48-Hour Copper Handi Stocks',
    detail:
      'Our regional curries begin with marrow, heirloom vine tomato, and caramelized onion bases simmered patiently over low embers.',
  },
  {
    index: '03.',
    title: 'Binchotan & Clay Tandoor Craft',
    detail:
      'Wild coastal seafood, pasture-raised cuts, and fermented sourdough breads are seared at 480°C inside custom seasoned clay ovens.',
  },
];

export function AboutSection() {
  return (
    <section id="story" className="py-20 sm:py-28 bg-[#FAF6ED] text-[#13261C]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Story */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#7D5B18] tracking-wide mb-3">
                Our Heritage · Est. 2018
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#13261C] text-balance">
                A quiet celebration of regional Indian hearth cooking
              </h2>

              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.7] text-[#273B30] max-w-[60ch]">
                <p>
                  Founded by Chef Vikramaditya Sen after twelve years documenting royal Awadhi kitchens and coastal spice estates from Kerala to Srinagar, The Spice Garden honors dishes made without shortcuts.
                </p>
                <p>
                  Rather than relying on generic curry bases, every dish is built from its own spice temper—allowing delicate floral cardamom, sun-dried kokum, and smoky Kashmiri chilies to speak with clarity.
                </p>
              </div>
            </div>

            {/* Numbered Editorial Pillars */}
            <div className="mt-10 pt-8 border-t border-[#13261C]/12 space-y-6">
              {CULINARY_PILLARS.map((pillar) => (
                <div key={pillar.index} className="grid grid-cols-[2.25rem_1fr] gap-3 items-baseline">
                  <span className="font-display text-lg font-semibold text-[#7D5B18] tabular-nums">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#13261C]">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#273B30]/90">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Balanced Stretched Photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[540px] rounded-sm overflow-hidden border border-[#13261C]/10 bg-[#F4EDE0]">
              <ResilientImage
                src={IMAGES.spiceCraft}
                alt="Green cardamom, star anise, cinnamon bark, black peppercorns, and Kashmiri chilies roasting in a brass pan"
                fallbackTitle="Morning Spice Tempering"
                className="w-full h-full lg:absolute lg:inset-0 object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-4 text-xs text-[#273B30]/80">
              <span>Whole spices toasted in hammered brass before morning service</span>
              <span className="tabular-nums shrink-0">07:30 Daily Prep</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
