import { votedPicks } from "../profileDate";

import PickCard from "../cards/PickCard";

export default function PollsVotedTab() {
  return (
    <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-black">Polls Voted</h3>

        <button className="rounded-xl border border-[#E8ECF7] px-5 py-2 text-sm font-bold">
          All Votes
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {votedPicks.map((pick) => (
          <PickCard key={pick.title} pick={pick} />
        ))}
      </div>
    </section>
  );
}