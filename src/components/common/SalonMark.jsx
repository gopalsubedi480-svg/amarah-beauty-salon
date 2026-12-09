
export default function SalonMark({ footer = false }) {
  return (
    <div
      className={`
        flex shrink-0 items-center justify-center
        border border-champagne/60
        ${
          footer
            ? 'w-10 h-10 rounded-xl bg-burgundy'
            : 'w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-br from-burgundy via-burgundy to-deepwine shadow-sm transition-all duration-300 group-hover:shadow-md group-hover:scale-[1.03]'
        }
      `}
    >
      <svg
        className={footer ? 'w-6 h-6 text-champagne' : 'w-[23px] h-[23px] sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-champagne'}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Crown */}
        <path
          d="M7 23L5.5 12L12.5 17.5L18 8.5L23.5 17.5L30.5 12L29 23H7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          fill="currentColor"
          fillOpacity="0.12"
        />

        {/* Crown Base */}
        <path
          d="M8 26H28"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Central Jewel */}
        <circle
          cx="18"
          cy="5.5"
          r="1.5"
          fill="currentColor"
        />

        {/* Decorative Detail */}
        <path
          d="M11 29H25"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
