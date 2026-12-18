import {TESTIMONIALS} from '../data/restaurantData';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-[#FAF6ED] text-[#13261C] border-t border-[#13261C]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl pb-10 border-b border-[#13261C]/12">
          <p className="text-sm font-medium text-[#7D5B18] tracking-wide mb-3">
            Guest Notes &amp; Reviews
          </p>
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#13261C] text-balance">
            Evenings remembered around the table
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="bg-[#F4EDE0]/70 border border-[#13261C]/10 rounded-sm p-7 flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none text-[#9E7625] block mb-3"
                >
                  “
                </span>
                <p className="text-[15px] leading-[1.7] text-[#13261C]/90">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-7 pt-5 border-t border-[#13261C]/10">
                <p className="font-display text-xl font-semibold text-[#13261C]">
                  {item.author}
                </p>
                <p className="text-xs text-[#273B30] mt-0.5">{item.role}</p>
                <p className="text-xs text-[#7D5B18] mt-1">{item.occasion}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
