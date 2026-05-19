const options = [
  {
    text: "Minimal and clean workspace",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=500&auto=format&fit=crop",
  },
  {
    text: "Cozy and warm workspace",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=500&auto=format&fit=crop",
  },
];

export default function LivePreview() {
  return (
    <div className="rounded-xl border border-[#e4e8f4] bg-white p-5">
      <h3 className="flex items-center gap-3 border-b border-[#edf0f8] pb-5 text-[15px] font-bold">
        ◉ Live preview
      </h3>

      <div className="mt-5">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/80?img=12"
            className="h-11 w-11 rounded-full"
            alt="Arjun Mehra"
          />
          <div>
            <h4 className="text-[13px] font-bold">Arjun Mehra</h4>
            <p className="text-[12px] text-[#6f77a4]">Just now · ⚙ Public</p>
          </div>
        </div>

        <h2 className="mt-5 text-[18px] font-extrabold leading-[1.35]">
          Which workspace do you prefer for maximum productivity?
        </h2>

        <div className="mt-4 space-y-2">
          {options.map((option) => (
            <div
              key={option.text}
              className="flex gap-3 rounded-lg border border-[#e4e8f4] p-2"
            >
              <img
                src={option.image}
                alt={option.text}
                className="h-[96px] w-[170px] rounded-md object-cover"
              />

              <div className="flex-1 py-3">
                <h4 className="text-[12px] font-bold leading-tight">
                  {option.text}
                </h4>
                <div className="mt-5 h-2 rounded-full bg-[#edf0f8]" />
                <div className="mt-1 text-right text-[12px] font-semibold text-[#6f77a4]">
                  0%
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[12px] text-[#6f77a4]">
          0 votes <span className="mx-2">·</span> Poll ends in 3d 0h
        </p>
      </div>
    </div>
  );
}