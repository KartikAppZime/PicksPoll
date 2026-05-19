const options = [
  {
    text: "Minimal and clean workspace",
    count: "28/100",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=600&auto=format&fit=crop",
  },
  {
    text: "Cozy and warm workspace",
    count: "24/100",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=600&auto=format&fit=crop",
  },
];

export default function PollOptions() {
  return (
    <div className="mt-7">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-[15px] font-bold">3. Add poll options</h3>
        <span className="text-[12px] font-semibold text-[#59629a]">
          Tips for good options ⓘ
        </span>
      </div>

      <div className="space-y-3">
        {options.map((option) => (
          <div
            key={option.text}
            className="flex items-center gap-4 rounded-lg border border-[#e4e8f4] bg-white p-3"
          >
            <span className="text-xl text-[#6973a0]">⁝⁝</span>

            <div className="relative">
              <img
                src={option.image}
                alt={option.text}
                className="h-[108px] w-[160px] rounded-lg object-cover"
              />
              <button className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-white text-[#111955] shadow">
                ×
              </button>
            </div>

            <div className="flex-1">
              <div className="relative">
                <input
                  defaultValue={option.text}
                  className="h-[48px] w-full rounded-lg border border-[#e4e8f4] px-4 text-[14px] font-medium outline-none"
                />
                <span className="absolute right-4 top-4 text-[12px] text-[#59629a]">
                  {option.count}
                </span>
              </div>

              <div className="mt-3 flex gap-3">
                <button className="h-9 rounded-lg border border-[#e4e8f4] bg-[#f8fbff] px-4 text-[12px] font-semibold text-[#0061ff]">
                  ⇧ Replace image
                </button>
                <button className="h-9 rounded-lg border border-[#e4e8f4] bg-[#f8fbff] px-4 text-[12px] font-semibold text-[#0061ff]">
                  ✦ Generate via AI
                </button>
              </div>
            </div>

            <button className="text-xl text-[#ff3158]">♲</button>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button className="text-[14px] font-semibold text-[#0061ff]">
          ＋ Add option
          <span className="ml-2 font-medium text-[#6f77a4]">
            Max 6 options
          </span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-[13px] text-[#59629a]">
            Allow multiple options
          </span>
          <div className="relative h-6 w-10 rounded-full bg-[#0061ff]">
            <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}