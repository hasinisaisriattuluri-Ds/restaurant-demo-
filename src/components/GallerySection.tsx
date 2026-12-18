import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_ITEMS} from '../data/restaurantData';
import {ResilientImage} from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 bg-[#F4EDE0] text-[#13261C] border-t border-[#13261C]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#13261C]/12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#7D5B18] tracking-wide mb-3">
              Inside The Spice Garden
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#13261C] text-balance">
              From brass spice pans to candlelit evenings
            </h2>
          </div>
          <p className="text-sm text-[#273B30] max-w-[38ch]">
            Select any photograph to inspect details of our kitchen craft and velvet-lined dining room.
          </p>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpanClass = item.spanWide ? 'md:col-span-8' : 'md:col-span-4';
            const aspectClass = item.spanWide ? 'aspect-[16/9]' : 'aspect-[4/3] md:aspect-[4/4.2]';

            return (
              <figure key={item.id} className={`${colSpanClass} group flex flex-col`}>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Inspect photograph: ${item.title}`}
                  className={`relative w-full ${aspectClass} overflow-hidden rounded-sm border border-[#13261C]/12 bg-[#13261C] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7625]`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0C1A13]/85 via-[#0C1A13]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
                  />
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#D9B45F]">{item.category}</p>
                      <p className="font-display text-xl sm:text-2xl font-medium text-[#FAF6ED] mt-0.5">
                        {item.title}
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-sm bg-[#FAF6ED]/15 text-[#FAF6ED] group-hover:bg-[#D9B45F] group-hover:text-[#13261C] transition-colors shrink-0">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0C1A13]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#13261C] border border-[#FAF6ED]/15 rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#FAF6ED]/12">
              <div>
                <p className="text-xs text-[#D9B45F]">{activeItem.category}</p>
                <h3 className="font-display text-xl sm:text-2xl text-[#FAF6ED]">
                  {activeItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-10 h-10 text-[#E7DCC7] hover:text-[#FAF6ED] hover:bg-[#FAF6ED]/10 rounded-sm transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0C1A13] max-h-[65vh] flex items-center justify-center overflow-hidden">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="w-full max-h-[65vh] object-contain"
              />
            </div>

            <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FAF6ED]/12">
              <p className="text-sm text-[#E7DCC7]">{activeItem.caption}</p>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                    )
                  }
                  aria-label="Previous photograph"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#FAF6ED]/20 text-[#FAF6ED] hover:border-[#D9B45F] hover:text-[#D9B45F] rounded-sm transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-[#D6C5A7] tabular-nums px-2">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)}
                  aria-label="Next photograph"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#FAF6ED]/20 text-[#FAF6ED] hover:border-[#D9B45F] hover:text-[#D9B45F] rounded-sm transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
