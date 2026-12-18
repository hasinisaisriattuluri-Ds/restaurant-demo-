import {ArrowRight} from 'lucide-react';
import {IMAGES, RESTAURANT_INFO} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[82vh] lg:min-h-[88vh] flex items-end bg-[#0C1A13] overflow-hidden"
    >
      {/* Background Photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={IMAGES.heroFeast}
          alt="Candlelit dining table at The Spice Garden with copper bowls of curry, saffron biryani, and blistered naan"
          priority
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Measured scrim for crisp >4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1A13] via-[#0C1A13]/65 to-[#0C1A13]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C1A13]/85 via-[#0C1A13]/40 to-transparent"
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <p className="animate-fade-up text-sm font-medium tracking-wide text-[#D9B45F] mb-4">
            {RESTAURANT_INFO.addressLine1} · Open-Fire Indian Kitchen
          </p>

          <h1 className="animate-fade-up-delay-1 font-display text-[clamp(2.65rem,5.2vw,4.5rem)] leading-[1.04] font-medium text-[#FAF6ED] text-balance tracking-tight">
            The Spice Garden
          </h1>

          <p className="animate-fade-up-delay-1 mt-5 text-base sm:text-lg leading-relaxed text-[#E7DCC7] max-w-[54ch]">
            Heirloom regional recipes tempered over glowing charcoal, served in a quiet botanical dining room where freshly ground single-origin spices meet warm evening hospitality.
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#reserve"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#13261C] bg-[#D9B45F] hover:bg-[#C59B43] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6ED]"
            >
              <span>Reserve Your Table</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#FAF6ED] border border-[#FAF6ED]/35 hover:border-[#D9B45F] hover:text-[#D9B45F] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B45F]"
            >
              Explore the Menu
            </a>
          </div>
        </div>

        {/* Quiet 3-column hospitality strip aligned below hero copy */}
        <div className="mt-14 pt-6 border-t border-[#FAF6ED]/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="text-[#D9B45F] font-medium">Evening &amp; Weekend Lunch</p>
            <p className="text-[#E7DCC7] mt-0.5 tabular-nums">Tue – Sun · From 12:00</p>
          </div>
          <div>
            <p className="text-[#D9B45F] font-medium">Clay Tandoor &amp; Copper Handis</p>
            <p className="text-[#E7DCC7] mt-0.5">Whole spices roasted fresh each morning</p>
          </div>
          <div>
            <p className="text-[#D9B45F] font-medium">Concierge Reservations</p>
            <p className="text-[#E7DCC7] mt-0.5">Instant table booking via WhatsApp</p>
          </div>
        </div>
      </div>
    </section>
  );
}
