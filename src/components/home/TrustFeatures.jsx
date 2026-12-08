const features = [
  {
    key: "pillar1",
  },
  {
    key: "pillar2",
  },
  {
    key: "pillar3",
  },
  {
    key: "pillar4",
  },
];

export default function TrustFeatures({ t }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5">
      {features.map(({ key, icon }) => (
        <div
          key={key}
          className="flex items-center gap-3 border border-[#E4D6D0] px-3 py-3  rounded-lg"
        >
          <span className="text-xs font-medium leading-snug text-deepwine sm:text-sm">
            {t[key]}
          </span>
        </div>
      ))}
    </div>
  );
}
