const settings = [
  { title: "4. Poll duration", value: "▣ 3 days" },
  { title: "Who can vote", value: "♙ Everyone" },
  { title: "Category", optional: true, value: "▣ Work & Career ×" },
];

export default function PollSettings() {
  return (
    <div className="mt-7 grid grid-cols-3 gap-8 rounded-lg border border-[#e4e8f4] bg-white p-3">
      {settings.map((setting) => (
        <div key={setting.title}>
          <h4 className="mb-2 text-[13px] font-bold">
            {setting.title}{" "}
            {setting.optional && (
              <span className="font-medium text-[#6f77a4]">(optional)</span>
            )}
          </h4>

          <div className="flex justify-between rounded-lg border border-[#e4e8f4] px-3 py-3 text-[13px] font-semibold">
            {setting.value}
            <span>⌄</span>
          </div>
        </div>
      ))}
    </div>
  );
}