import { FaChevronDown } from "react-icons/fa";

const tabs = ["For You", "Trending", "Latest", "Popular", "Following"];

export default function ExploreTabs() {
  return (
    <div className="mb-8 flex items-center justify-between border-b border-gray-200">
      <div className="flex gap-10">
        {tabs.map((tab, index) => (
          <button
            key={tab}
            className={`pb-4 text-[15px] font-semibold ${
              index === 0
                ? "border-b-2 border-[#0060FF] text-gray-950"
                : "text-gray-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <button className="mb-3 flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-2 text-[13px] font-bold text-gray-700">
        All Picks
        <FaChevronDown className="text-[10px]" />
      </button>
    </div>
  );
}