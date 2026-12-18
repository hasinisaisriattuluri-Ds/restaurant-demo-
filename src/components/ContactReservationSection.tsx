import {useMemo, useState} from 'react';
import {Check, Copy, Mail, MessageCircle, Phone} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

const TIME_SLOTS = ['12:30', '13:30', '18:00', '19:15', '20:30', '21:15'];
const SEATING_OPTIONS = [
  'Main Dining Room',
  'Botanical Courtyard',
  'Chef’s Tandoor Counter',
  'Private Alcove (8+)',
];

function getDefaultDateString(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split('T')[0];
}

export function ContactReservationSection() {
  const [guestName, setGuestName] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState(getDefaultDateString);
  const [timeSlot, setTimeSlot] = useState('19:15');
  const [seating, setSeating] = useState('Main Dining Room');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [showNameHint, setShowNameHint] = useState(false);

  const formattedMessage = useMemo(() => {
    const namePart = guestName.trim() || 'Guest';
    const guestLabel = guests === '1' ? '1 Guest' : `${guests} Guests`;
    const lines = [
      `Hello The Spice Garden,`,
      `I would like to request a table reservation:`,
      `• Name: ${namePart}`,
      `• Party Size: ${guestLabel}`,
      `• Date: ${date}`,
      `• Time: ${timeSlot}`,
      `• Seating Preference: ${seating}`,
    ];
    if (notes.trim()) {
      lines.push(`• Notes / Allergies: ${notes.trim()}`);
    }
    return lines.join('\n');
  }, [guestName, guests, date, timeSlot, seating, notes]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${RESTAURANT_INFO.whatsappNumberRaw}?text=${encodeURIComponent(formattedMessage)}`;
  }, [formattedMessage]);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!guestName.trim()) {
      event.preventDefault();
      setShowNameHint(true);
      return;
    }
    setShowNameHint(false);
  };

  return (
    <section
      id="reserve"
      className="py-20 sm:py-28 bg-[#FAF6ED] text-[#13261C] border-t border-[#13261C]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Concierge Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#7D5B18] tracking-wide mb-3">
              Reservations &amp; Concierge
            </p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-medium text-[#13261C] text-balance">
              Reserve your table via WhatsApp
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#273B30] max-w-[46ch]">
              Configure your preferred evening details on the right and send your request directly to our host desk on WhatsApp—no deposits or portals required.
            </p>

            {/* Direct Contact Channels */}
            <div className="mt-10 pt-8 border-t border-[#13261C]/12 space-y-6">
              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-[#7D5B18] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#13261C]">
                    WhatsApp Host Desk
                  </p>
                  <p className="text-sm text-[#273B30] tabular-nums mt-0.5">
                    {RESTAURANT_INFO.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#7D5B18] mt-1">
                    {RESTAURANT_INFO.whatsappPlaceholderNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#7D5B18] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#13261C]">Telephone Inquiries</p>
                  <a
                    href={`tel:${RESTAURANT_INFO.whatsappNumberRaw}`}
                    className="text-sm text-[#273B30] hover:text-[#7D5B18] underline underline-offset-4 tabular-nums mt-0.5 inline-block"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#7D5B18] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#13261C]">Private Dining &amp; Events</p>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="text-sm text-[#273B30] hover:text-[#7D5B18] underline underline-offset-4 mt-0.5 inline-block"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Reservation Composer */}
          <div className="lg:col-span-7 bg-[#F4EDE0] border border-[#13261C]/12 rounded-sm p-6 sm:p-9">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#13261C]">
              Table Request Details
            </h3>
            <p className="mt-1 text-sm text-[#273B30]/85">
              Personalize your booking message below before opening WhatsApp.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Guest Name */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="res-name"
                  className="block text-xs font-semibold text-[#13261C] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (showNameHint && e.target.value.trim()) setShowNameHint(false);
                  }}
                  placeholder="e.g. Aarav Kapoor"
                  className={`w-full px-4 py-3 text-sm bg-[#FAF6ED] text-[#13261C] placeholder:text-[#273B30]/45 border rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9E7625]/40 ${
                    showNameHint ? 'border-red-700' : 'border-[#13261C]/18'
                  }`}
                />
                {showNameHint && (
                  <p className="mt-1.5 text-xs font-medium text-red-800">
                    Please enter your name so our host desk knows who to welcome.
                  </p>
                )}
              </div>

              {/* Date */}
              <div>
                <label
                  htmlFor="res-date"
                  className="block text-xs font-semibold text-[#13261C] mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="res-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#FAF6ED] text-[#13261C] border border-[#13261C]/18 rounded-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#9E7625]/40"
                />
              </div>

              {/* Party Size */}
              <div>
                <label
                  htmlFor="res-guests"
                  className="block text-xs font-semibold text-[#13261C] mb-1.5"
                >
                  Party Size
                </label>
                <select
                  id="res-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#FAF6ED] text-[#13261C] border border-[#13261C]/18 rounded-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#9E7625]/40"
                >
                  {['1', '2', '3', '4', '5', '6', '7', '8+'].map((count) => (
                    <option key={count} value={count}>
                      {count === '1' ? '1 Guest' : `${count} Guests`}
                    </option>
                  ))}
                </select>
              </div>

              {/* Time Slot */}
              <div className="sm:col-span-2">
                <span className="block text-xs font-semibold text-[#13261C] mb-2">
                  Preferred Seating Time
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        aria-pressed={active}
                        className={`py-2.5 px-3 text-xs font-medium rounded-sm border tabular-nums transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#13261C] text-[#FAF6ED] border-[#13261C]'
                            : 'bg-[#FAF6ED] text-[#13261C] border-[#13261C]/15 hover:border-[#9E7625]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Seating Preference */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="res-seating"
                  className="block text-xs font-semibold text-[#13261C] mb-1.5"
                >
                  Dining Area Preference
                </label>
                <select
                  id="res-seating"
                  value={seating}
                  onChange={(e) => setSeating(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-[#FAF6ED] text-[#13261C] border border-[#13261C]/18 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9E7625]/40"
                >
                  {SEATING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Special Notes */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-semibold text-[#13261C] mb-1.5"
                >
                  Dietary Notes or Occasion (Optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anniversary table, vegan tasting menu, or nut allergy..."
                  className="w-full px-4 py-3 text-sm bg-[#FAF6ED] text-[#13261C] placeholder:text-[#273B30]/45 border border-[#13261C]/18 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#9E7625]/40 resize-none"
                />
              </div>
            </div>

            {/* Live Message Preview */}
            <div className="mt-6 p-4 bg-[#FAF6ED] border border-[#13261C]/12 rounded-sm">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-medium text-[#7D5B18]">
                  WhatsApp Message Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#13261C] hover:text-[#7D5B18] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B3629]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs leading-relaxed text-[#273B30] whitespace-pre-wrap font-sans">
                {formattedMessage}
              </pre>
            </div>

            {/* Primary WhatsApp Action */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#FAF6ED] bg-[#13261C] hover:bg-[#1B3629] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7625]"
              >
                <MessageCircle className="w-4 h-4 text-[#D9B45F]" aria-hidden="true" />
                <span>Reserve on WhatsApp</span>
              </a>

              <p className="text-xs text-[#273B30]/80">
                Opens WhatsApp to{' '}
                <span className="font-medium text-[#13261C] tabular-nums">
                  {RESTAURANT_INFO.phoneDisplay}
                </span>{' '}
                (placeholder)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
