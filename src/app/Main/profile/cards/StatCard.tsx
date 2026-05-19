import { FaChartBar, FaCommentDots, FaPoll, FaRegHeart } from "react-icons/fa";

import { sidebarStats } from "../profileDate";

const iconMap = {
  polls: {
    icon: FaPoll,
    bg: "bg-blue-100",
    color: "text-[#0d64ff]",
  },
  votes: {
    icon: FaChartBar,
    bg: "bg-blue-100",
    color: "text-[#0d64ff]",
  },
  comments: {
    icon: FaCommentDots,
    bg: "bg-green-100",
    color: "text-green-500",
  },
  topics: {
    icon: FaRegHeart,
    bg: "bg-orange-100",
    color: "text-orange-500",
  },
};

export default function StatCard() {
  return (
    <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div className="mb-5 flex justify-between">
        <h3 className="text-lg font-black">Your Stats</h3>

        <a className="text-xs font-bold text-[#0d64ff]">View all</a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {sidebarStats.map((stat) => {
          const config = iconMap[stat.type as keyof typeof iconMap];
          const Icon = config.icon;

          return (
            <div
              key={stat.label}
              className="flex items-center gap-3 rounded-xl bg-[#f6f8ff] p-4"
            >
              <span
                className={`grid h-10 w-10 place-items-center rounded-full ${config.bg} ${config.color}`}
              >
                <Icon />
              </span>

              <p>
                <b className="block text-lg">{stat.value}</b>
                <span className="text-xs font-bold text-[#69729a]">
                  {stat.label}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}