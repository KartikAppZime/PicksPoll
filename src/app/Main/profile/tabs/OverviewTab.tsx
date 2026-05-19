import { activity, picks } from "../profileDate";

import PickCard from "../cards/PickCard";
import ActivityItem from "../cards/ActivityCard";

export default function OverviewTab() {
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-black">📌 Pinned Picks</h3>

          <a className="text-xs font-bold text-[#0d64ff]">View all</a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {picks.map((pick) => (
            <PickCard key={pick.title} pick={pick} />
          ))}
        </div>
      </section>
    </div>
  );
}