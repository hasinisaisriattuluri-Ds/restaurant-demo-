import {Clock, ExternalLink, MapPin} from 'lucide-react';
import {OPENING_HOURS, RESTAURANT_INFO} from '../data/restaurantData';

export function LocationHoursSection() {
  return (
    <section
      id="visit"
      className="py-20 sm:py-28 bg-[#13261C] text-[#FAF6ED] border-t border-[#D9B45F]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Stylized Botanical District Map & Address */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#D9B45F] tracking-wide mb-3">
                Location &amp; Arrival
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#FAF6ED] text-balance">
                Visit us in the Botanical Quarter
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#E7DCC7]/90 max-w-[52ch]">
                Tucked behind the glass conservatory on Botanical Row, three minutes on foot from Bond Street and Green Park stations. Evening valet available Thursday through Sunday.
              </p>
            </div>

            {/* Custom Architectural Neighborhood Map Card */}
            <div className="mt-8 bg-[#0C1A13] border border-[#FAF6ED]/15 rounded-sm overflow-hidden">
              <div className="relative h-64 sm:h-72 w-full bg-[#0F2017] p-4 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 600 320"
                  className="w-full h-full"
                  role="img"
                  aria-label="Illustrated street map showing The Spice Garden at 142 Botanical Row"
                >
                  {/* Subtle parchment/forest architectural grid */}
                  <rect width="600" height="320" fill="#0F2017" />
                  <g stroke="#254837" strokeWidth="1.5" opacity="0.65">
                    <line x1="0" y1="75" x2="600" y2="75" />
                    <line x1="0" y1="160" x2="600" y2="160" />
                    <line x1="0" y1="245" x2="600" y2="245" />
                    <line x1="120" y1="0" x2="120" y2="320" />
                    <line x1="295" y1="0" x2="295" y2="320" />
                    <line x1="465" y1="0" x2="465" y2="320" />
                  </g>

                  {/* Botanical Gardens Park Block */}
                  <rect
                    x="320"
                    y="180"
                    width="125"
                    height="55"
                    rx="2"
                    fill="#1B3629"
                    stroke="#D9B45F"
                    strokeOpacity="0.28"
                  />
                  <text
                    x="382"
                    y="212"
                    textAnchor="middle"
                    fill="#E7DCC7"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Conservatory Gardens
                  </text>

                  {/* Main Avenues */}
                  <path
                    d="M 40 160 L 560 160"
                    stroke="#D9B45F"
                    strokeWidth="2.5"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M 295 25 L 295 295"
                    stroke="#D9B45F"
                    strokeWidth="2"
                    strokeOpacity="0.35"
                  />

                  {/* Street Labels */}
                  <text
                    x="185"
                    y="150"
                    fill="#D6C5A7"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Botanical Row
                  </text>
                  <text
                    x="305"
                    y="55"
                    fill="#D6C5A7"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Grosvenor Walk
                  </text>

                  {/* Station Markers */}
                  <circle cx="120" cy="75" r="4" fill="#E7DCC7" />
                  <text
                    x="132"
                    y="79"
                    fill="#E7DCC7"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Bond St Station (3 min)
                  </text>

                  <circle cx="465" cy="245" r="4" fill="#E7DCC7" />
                  <text
                    x="476"
                    y="249"
                    fill="#E7DCC7"
                    fontSize="10"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Green Park (5 min)
                  </text>

                  {/* Restaurant Pin */}
                  <circle cx="295" cy="160" r="18" fill="#D9B45F" fillOpacity="0.22" />
                  <circle cx="295" cy="160" r="7" fill="#D9B45F" />
                  <rect
                    x="221"
                    y="112"
                    width="148"
                    height="30"
                    rx="2"
                    fill="#13261C"
                    stroke="#D9B45F"
                    strokeWidth="1"
                  />
                  <text
                    x="295"
                    y="131"
                    textAnchor="middle"
                    fill="#FAF6ED"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    The Spice Garden
                  </text>
                </svg>
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FAF6ED]/12">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D9B45F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[#FAF6ED]">
                      {RESTAURANT_INFO.addressLine1}
                    </p>
                    <p className="text-sm text-[#D6C5A7]">{RESTAURANT_INFO.addressLine2}</p>
                  </div>
                </div>

                <a
                  href={RESTAURANT_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FAF6ED] border border-[#FAF6ED]/25 hover:border-[#D9B45F] hover:text-[#D9B45F] rounded-sm transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <span>Open Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Opening Hours & Dining Policies */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#1B3629]/55 border border-[#FAF6ED]/12 rounded-sm p-7 sm:p-10">
            <div>
              <div className="flex items-center gap-2.5 text-[#D9B45F] mb-3">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <p className="text-sm font-medium tracking-wide">Opening Hours</p>
              </div>
              <h3 className="font-display text-3xl font-medium text-[#FAF6ED]">
                Lunch, Dinner &amp; Sunday Feast
              </h3>

              <div className="mt-8 divide-y divide-[#FAF6ED]/12 border-y border-[#FAF6ED]/12">
                {OPENING_HOURS.map((slot) => (
                  <div
                    key={slot.days}
                    className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-base font-medium text-[#FAF6ED]">{slot.days}</p>
                      <p className="text-xs text-[#D6C5A7] mt-0.5">{slot.service}</p>
                    </div>
                    <p
                      className={`text-sm font-medium tabular-nums ${
                        slot.hours === 'Closed' ? 'text-[#D6C5A7]/70' : 'text-[#D9B45F]'
                      }`}
                    >
                      {slot.hours}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="font-medium text-[#FAF6ED]">Private Conservatory Dining</p>
                <p className="mt-1 text-xs leading-relaxed text-[#D6C5A7]">
                  Our glass-walled alcove seats up to 14 guests for family celebrations and curated tasting menus.
                </p>
              </div>
              <div>
                <p className="font-medium text-[#FAF6ED]">Smart Evening Attire</p>
                <p className="mt-1 text-xs leading-relaxed text-[#D6C5A7]">
                  Walk-in guests are always welcome at our brass bar counter for chaat plates and botanical cocktails.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
