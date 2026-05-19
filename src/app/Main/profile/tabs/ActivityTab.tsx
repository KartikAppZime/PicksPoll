import { activity } from "../profileDate";
import { FaChevronDown } from "react-icons/fa";

import ActivityItem from "../cards/ActivityCard";

export default function ActivityTab() {
  return (
    <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-black">Activity</h3>

        <div className="relative inline-block">
  <select className="appearance-none rounded-xl border border-[#E8ECF7] bg-white py-2.5 pl-4 pr-10 text-sm font-semibold text-gray-700 shadow-sm outline-none transition hover:border-blue-400 focus:border-[#0060FF] focus:ring-4 focus:ring-blue-100">
    <option>All Activity</option>
    <option>Polls</option>
    <option>Discussions</option>
    <option>Trending</option>
    <option>Following</option>
  </select>

  <FaChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-500" />
</div>
      </div>

      <div className="space-y-4">
        {activity.map((item) => (
          <ActivityItem key={item.text} item={item} />
        ))}
      </div>
    </section>
  );
}