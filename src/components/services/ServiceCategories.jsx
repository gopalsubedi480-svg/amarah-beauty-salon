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
    <div id="categoryTabs" className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar" role="tablist" aria-label="Service Categories">
      {categoryKeys.map(([id, key]) => {
        const active = activeCategory === id;
        const classes = active
          ? 'bg-burgundy text-white shadow-sm border-burgundy'
          : 'bg-cream text-deepwine hover:bg-softpink/70 border-champagne/40';
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(id)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${classes}`}
          >
            {t[key]}
          </button>
        );
      })}
    </div>
  );
}
