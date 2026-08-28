export default function EventVenue({
  name,
  location,
  accent = "#d8b46a",
}: {
  name: string;
  location: string;
  accent?: string;
}) {
  const query = `${name}, ${location}`;
  const link = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div className="mt-9 text-center">
      <span className="cap text-[0.52rem]" style={{ color: accent }}>
        The Venue
      </span>
      <h4 className="serif mt-3 text-2xl font-medium text-[#f0e8db]">{name}</h4>
      <p className="serif mt-1 text-sm italic text-[#c9c1ad]">{location}</p>
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="serif mt-5 inline-flex items-center gap-2 border px-5 py-2 text-xs uppercase tracking-[0.22em] transition-all duration-300 hover:bg-white/[0.06]"
        style={{ borderColor: `${accent}80`, color: accent }}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.7" />
        </svg>
        Open Map
      </a>
    </div>
  );
}