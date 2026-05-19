import {
  FaChartBar,
  FaCommentDots,
  FaPoll,
  FaRegHeart,
} from "react-icons/fa";

const stats = [
  {
    icon: FaPoll,
    value: "42",
    label: "Polls Created",
    bg: "bg-[#EEF2FF]",
    color: "text-[#4F6BFF]",
  },
  {
    icon: FaChartBar,
    value: "1.2K",
    label: "Total Votes",
    bg: "bg-[#EEF4FF]",
    color: "text-[#3B82F6]",
  },
  {
    icon: FaCommentDots,
    value: "312",
    label: "Comments",
    bg: "bg-[#EAFBF1]",
    color: "text-[#22C55E]",
  },
  {
    icon: FaRegHeart,
    value: "28",
    label: "Topics Followed",
    bg: "bg-[#FFF3E8]",
    color: "text-[#F59E0B]",
  },
];

export default function StatsCard() {
  return (
    <section className="rounded-[18px] border border-[#E8ECF7] bg-white p-5 shadow-[0_18px_45px_rgba(30,42,92,0.06)] sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-[#101735]">
          Your Stats
        </h3>

        <button className="text-sm font-bold text-[#0061FF]">
          View all
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex min-h-[96px] items-center gap-4 rounded-2xl bg-[#FAFBFF] p-4"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-full ${item.bg}`}
              >
                <Icon className={`text-[20px] ${item.color}`} />
              </div>

              <div>
                <h4 className="text-[28px] font-extrabold leading-none text-[#101735]">
                  {item.value}
                </h4>

                <p className="mt-1 text-[13px] font-semibold text-[#69729F]">
                  {item.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}