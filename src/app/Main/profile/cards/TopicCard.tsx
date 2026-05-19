import { topTopics } from "../profileDate";

export default function TopicCard() {
  return (
    <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div className="mb-5 flex justify-between">
        <h3 className="text-lg font-black">Top Topics</h3>

        <a className="text-xs font-bold text-[#0d64ff]">View all</a>
      </div>

      <div className="space-y-4 text-sm font-bold">
        {topTopics.map((topic) => (
          <div
            key={topic.name}
            className="grid grid-cols-[20px_1fr_60px] items-center gap-2"
          >
            <span className="text-[#0d64ff]">#</span>

            <span className="text-[#0d64ff]">{topic.name}</span>

            <span className="text-xs text-[#69729a]">{topic.count}</span>

            <div />

            <div className="col-span-2 h-1.5 rounded bg-[#E8ECF7]">
              <div
                className="h-full rounded bg-blue-400"
                style={{ width: `${topic.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}