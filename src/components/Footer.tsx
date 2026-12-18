import {RESTAURANT_INFO} from '../data/restaurantData';

export function Footer() {
  return (
    <footer className="bg-[#0C1A13] text-[#E7DCC7] border-t border-[#D9B45F]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#FAF6ED]/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-semibold text-[#FAF6ED] tracking-tight"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="mt-2 text-sm text-[#D6C5A7] max-w-[38ch] leading-relaxed">
              {RESTAURANT_INFO.tagline}. Open-fire tandoor craft, regional copper-pot curries, and seasonal botanical hospitality.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-medium text-[#D9B45F] mb-3">Explore</p>
            <a href="#story" className="block hover:text-[#FAF6ED] transition-colors">
              Our Heritage
            </a>
            <a href="#signatures" className="block hover:text-[#FAF6ED] transition-colors">
              Signature Dishes
            </a>
            <a href="#menu" className="block hover:text-[#FAF6ED] transition-colors">
              Full Menu
            </a>
            <a href="#gallery" className="block hover:text-[#FAF6ED] transition-colors">
              Food Gallery
            </a>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <p className="font-medium text-[#D9B45F] mb-3">Visit &amp; Reservations</p>
            <p>{RESTAURANT_INFO.addressLine1}</p>
            <p>{RESTAURANT_INFO.addressLine2}</p>
            <p className="pt-1 tabular-nums text-[#FAF6ED]">{RESTAURANT_INFO.phoneDisplay}</p>
            <p className="text-xs text-[#D6C5A7]/80">
              Tuesday – Sunday · Lunch &amp; Evening Service
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#D6C5A7]/75">
          <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name}. Fictional restaurant showcase.</p>
          <p>Static frontend built for effortless deployment.</p>
        </div>
      </div>
    </footer>
  );
}
