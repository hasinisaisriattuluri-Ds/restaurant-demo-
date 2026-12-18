import {ArrowUpRight} from 'lucide-react';
import {SIGNATURE_DISHES} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

export function SignatureDishesSection() {
  return (
    <section
      id="signatures"
      className="py-20 sm:py-28 bg-[#13261C] text-[#FAF6ED] border-y border-[#D9B45F]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#FAF6ED]/15">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#D9B45F] tracking-wide mb-3">
              Signature Creations
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#FAF6ED] text-balance">
              Dishes that define our evening table
            </h2>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D9B45F] hover:text-[#FAF6ED] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>View Full À La Carte Menu</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 2x2 Editorial Grid with consistent 4:3 imagery */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SIGNATURE_DISHES.map((dish) => (
            <article
              key={dish.id}
              className="group bg-[#1B3629]/55 border border-[#FAF6ED]/10 rounded-sm overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0C1A13]">
                <ResilientImage
                  src={dish.image}
                  alt={dish.imageAlt}
                  fallbackTitle={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  {/* Zero-pill clean unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#D9B45F]">
                    <span>{dish.region}</span>
                    {dish.dietary.map((item) => (
                      <span key={item} className="inline-flex items-center gap-2.5">
                        <span aria-hidden="true" className="text-[#FAF6ED]/35">·</span>
                        <span className="text-[#E7DCC7]">{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-medium text-[#FAF6ED] leading-snug">
                      {dish.name}
                    </h3>
                    <span className="font-display text-2xl font-semibold text-[#D9B45F] tabular-nums shrink-0">
                      ${dish.price}
                    </span>
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#E7DCC7]/90">
                    {dish.description}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-[#FAF6ED]/10 text-xs text-[#D6C5A7]">
                  {dish.pairingNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
