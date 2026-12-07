export default function ServiceSearch({ value, onChange, placeholder }) {
  return (
    <div className="relative min-w-[240px] sm:min-w-[280px]">
      <input
        id="serviceSearchInput"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-cream border border-champagne/50 text-sm text-deepwine placeholder-[#8C6476] focus:outline-none focus:ring-2 focus:ring-burgundy/40 focus:border-burgundy"
      />
      <svg className="w-4 h-4 text-burgundy/70 absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
      </svg>
    </div>
  );
}
