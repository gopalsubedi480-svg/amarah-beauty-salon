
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
    <div
      id="categoryTabs"
      className="flex items-center gap-6 sm:gap-8 overflow-x-auto border-b border-[#E9DFE2] no-scrollbar"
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
            className={`relative shrink-0 py-3 text-sm font-medium transition-colors ${
              active
                ? 'text-burgundy'
                : 'text-[#78666D] hover:text-deepwine'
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
  );
}
