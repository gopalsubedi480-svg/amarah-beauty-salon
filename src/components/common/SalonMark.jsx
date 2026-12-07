export default function SalonMark({ footer = false }) {
  const boxClass = footer
    ? 'w-10 h-10 rounded-xl bg-burgundy'
    : 'w-11 h-11 rounded-2xl bg-gradient-to-br from-burgundy to-deepwine shadow-md group-hover:scale-105 transition-transform';

  return (
    <div className={`${boxClass} flex items-center justify-center border border-champagne/50`}>
      <svg className={footer ? 'w-6 h-6 text-champagne' : 'w-7 h-7 text-champagne'} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 24L4 12L12.5 17.5L18 8L23.5 17.5L32 12L30 24H6Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M6 27.5H30" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        {!footer && <>
          <circle cx="18" cy="5.5" r="1.5" fill="currentColor" />
          <circle cx="4" cy="9.5" r="1.2" fill="currentColor" />
          <circle cx="32" cy="9.5" r="1.2" fill="currentColor" />
        </>}
      </svg>
    </div>
  );
}
