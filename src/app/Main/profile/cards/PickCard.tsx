import { FaBookmark } from "react-icons/fa";

type Pick = {
  category: string;
  title: string;
  image: string;
  votes: string;
  status: string;
  options: {
    label: string;
    percent: number;
  }[];
};

export default function PickCard({ pick }: { pick: Pick }) {
  return (
    <article className="overflow-hidden rounded-xl border border-[#E8ECF7] bg-white shadow-sm">
      <div
        className="relative h-[108px] bg-cover bg-center"
        style={{ backgroundImage: `url(${pick.image})` }}
      >
        <span className="absolute left-3 top-3 rounded-full bg-blue-100 px-3 py-1 text-[10px] font-black text-[#0d64ff]">
          {pick.category}
        </span>
      </div>

      <div className="p-4">
        <h4 className="min-h-[44px] text-[14px] font-black leading-5">
          {pick.title}
        </h4>

        <div className="mt-3 space-y-3 text-xs font-bold">
          {pick.options.map((option) => (
            <div key={option.label}>
              <div className="mb-1 flex justify-between">
                <span>{option.label}</span>
                <span>{option.percent}%</span>
              </div>

              <div className="h-1 rounded bg-[#E8ECF7]">
                <div
                  className="h-1 rounded bg-[#0d64ff]"
                  style={{ width: `${option.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-between text-[11px] font-bold text-[#69729a]">
          <span>
            {pick.votes} • {pick.status}
          </span>

          <FaBookmark className="text-[#0d64ff]" />
        </div>
      </div>
    </article>
  );
}