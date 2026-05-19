export default function PollVisibility() {
  return (
    <div className="rounded-xl border border-[#e4e8f4] bg-white p-5">
      <h3 className="mb-5 text-[16px] font-extrabold">Poll visibility</h3>

      <div className="space-y-5">
        <VisibilityItem
          title="Public"
          desc="Anyone on PicksPool can see and vote."
          active
        />

        <VisibilityItem
          title="Followers"
          desc="Only your followers can see and vote."
        />

        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <span className="h-5 w-5">♙</span>
            <div>
              <h4 className="text-[13px] font-bold">Custom</h4>
              <p className="text-[11px] text-[#6f77a4]">
                Choose who can see and vote.
              </p>
            </div>
          </div>

          <button className="h-7 w-7 rounded-md border border-[#e4e8f4]">
            ⌄
          </button>
        </div>
      </div>
    </div>
  );
}

function VisibilityItem({
  title,
  desc,
  active,
}: {
  title: string;
  desc: string;
  active?: boolean;
}) {
  return (
    <label className="flex items-start justify-between">
      <div className="flex gap-4">
        <span
          className={`h-5 w-5 rounded-full border-2 ${
            active ? "border-[#0061ff]" : "border-[#10164f]"
          }`}
        />
        <div>
          <h4 className="text-[13px] font-bold">{title}</h4>
          <p className="text-[11px] text-[#6f77a4]">{desc}</p>
        </div>
      </div>

      <span
        className={`h-5 w-5 rounded-full ${
          active
            ? "border-4 border-[#0061ff]"
            : "border-2 border-[#cfd5e8]"
        }`}
      />
    </label>
  );
}