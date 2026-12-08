
const categoryKeys = [
  ['all', 'catAll'],
  ['hair', 'catHair'],
  ['packages', 'catPackages'],
  ['waxing', 'catWaxing'],
  ['nails', 'catNails'],
  ['spa', 'catSpa'],
];

export default function ServiceCategories({ activeCategory, onSelect, t }) {
  return (
    <>
      {/* Mobile Category Dropdown */}
      <div className="sm:hidden">
        <label
          htmlFor="serviceCategorySelect"
          className="block text-xs font-medium text-[#78666D] mb-2"
        >
          {t.catAll}
        </label>

        <div className="relative">
          <select
            id="serviceCategorySelect"
            value={activeCategory}
            onChange={(event) => onSelect(event.target.value)}
            aria-label="Select service category"
            className="w-full appearance-none px-4 py-3 pe-10 rounded-xl border  text-sm font-medium text-deepwine focus:outline-none focus:border-burgundy"
          >
            {categoryKeys.map(([id, key]) => (
              <option key={id} value={id}>
                {t[key]}
              </option>
            ))}
          </select>

          <svg
            className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-burgundy pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m6 9 6 6 6-6"
            />
          </svg>
        </div>
      </div>

      {/* Desktop Category Navigation */}
      <div
        id="categoryTabs"
        className="hidden sm:flex items-center gap-8 overflow-x-auto border-b border-[#E9DFE2] no-scrollbar"
        role="tablist"
        aria-label="Service Categories"
      >
        {categoryKeys.map(([id, key]) => {
          const active = activeCategory === id;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(id)}
              className={`relative shrink-0 whitespace-nowrap py-3 text-sm font-medium ${
                active ? 'text-burgundy' : 'text-[#78666D]'
              }`}
            >
              {t[key]}

              {active && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-burgundy" />
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
