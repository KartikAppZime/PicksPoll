const tips = [
  {
    icon: "▧",
    title: "Use clear and relatable images",
    desc: "Images help your poll stand out and get more votes.",
    style: "bg-[#e8fff5] text-[#1bbb8d]",
  },
  {
    icon: "▨",
    title: "Keep option text short",
    desc: "Short text is easy to read and understand.",
    style: "bg-[#eaf6ff] text-[#0091ff]",
  },
  {
    icon: "▣",
    title: "Choose a relevant question",
    desc: "Make sure your poll is engaging and relevant.",
    style: "bg-[#eef0ff] text-[#5964ff]",
  },
  {
    icon: "⊙",
    title: "Enable multiple options if needed",
    desc: "This gives voters more flexibility.",
    style: "bg-[#fff0e7] text-[#ff7a2f]",
  },
];

export default function PollTips() {
  return (
    <div className="rounded-xl border border-[#e4e8f4] bg-white p-5">
      <h3 className="mb-5 text-[16px] font-extrabold">
        Tips for a great poll
      </h3>

      <div className="space-y-5">
        {tips.map((tip) => (
          <div key={tip.title} className="flex gap-4">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${tip.style}`}
            >
              {tip.icon}
            </span>

            <div>
              <h4 className="text-[13px] font-bold">{tip.title}</h4>
              <p className="mt-1 text-[12px] text-[#6f77a4]">{tip.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}