import {
  FaBookmark,
  FaCheck,
  FaComment,
  FaEllipsisH,
  FaHeart,
  FaRetweet,
  FaShareSquare,
} from "react-icons/fa";

const options = [
  {
    label: "Love it! Better balance & happier teams",
    percent: 63,
    votes: 774,
    selected: true,
  },
  {
    label: "Skeptical. Productivity might drop",
    percent: 24,
    votes: 299,
  },
  {
    label: "Depends on the role and industry",
    percent: 13,
    votes: 163,
  },
];

export default function PollCard() {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex cursor-pointer items-center gap-3">
          <img
            src="https://i.pravatar.cc/150?img=13"
            alt="Mike Johnson"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <div className="font-bold text-[15px] text-gray-900">
              Mike Johnson
            </div>
            <div className="text-xs text-gray-500">@mikejohnson • 2h ago</div>
          </div>
        </div>

        <button className="rounded-full p-2 text-gray-400 hover:bg-gray-100">
          <FaEllipsisH />
        </button>
      </div>

      <h3 className="mb-2 text-lg font-bold leading-snug text-gray-900">
        What's your take on the 4-day work week?
      </h3>

      <p className="mb-4 text-[14px] text-gray-600">
        Companies are experimenting with shorter work weeks. Is this the future
        of productivity?
      </p>

      <div className="mb-4 space-y-3">
        {options.map((option) => (
          <div
            key={option.label}
            className={`relative cursor-pointer overflow-hidden rounded-xl border ${
              option.selected
                ? "border-blue-100 bg-blue-50/50"
                : "border-gray-200 bg-white hover:bg-gray-50"
            }`}
          >
            <div
              className={`absolute bottom-0 left-0 top-0 z-0 ${
                option.selected
                  ? "border-b-2 border-blue-600 bg-white"
                  : "border-b-2 border-gray-200 bg-gray-50"
              }`}
              style={{ width: `${option.percent}%` }}
            />

            <div className="relative z-10 flex items-center justify-between p-3.5">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                    option.selected
                      ? "bg-[#0060FF] text-white"
                      : "border border-gray-300 bg-white"
                  }`}
                >
                  {option.selected && <FaCheck className="text-[10px]" />}
                </div>

                <span
                  className={`text-sm ${
                    option.selected
                      ? "font-semibold text-blue-700"
                      : "font-medium text-gray-800"
                  }`}
                >
                  {option.label}
                </span>
              </div>

              <div className="shrink-0 pl-4 text-right">
                <div className="text-sm font-bold">{option.percent}%</div>
                <div className="text-[10px] text-gray-500">
                  {option.votes} votes
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-4 flex items-center border-b border-gray-100 pb-4 text-[13px] text-gray-500">
        <span>1,248 votes</span>
        <span className="mx-1.5">•</span>
        <span>Poll ends in 22h 45m</span>
      </div>

      <div className="flex items-center justify-between px-1 text-gray-500">
        <Action icon={<FaComment />} count="86" />
        <Action icon={<FaRetweet />} count="34" />
        <Action icon={<FaHeart />} count="128" />
        <Action icon={<FaShareSquare />} />
        <Action icon={<FaBookmark />} />
      </div>
    </article>
  );
}

function Action({ icon, count }: { icon: React.ReactNode; count?: string }) {
  return (
    <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition hover:bg-blue-50 hover:text-[#0060FF]">
      <span className="text-[18px]">{icon}</span>
      {count && <span className="text-[13px] font-medium">{count}</span>}
    </button>
  );
}