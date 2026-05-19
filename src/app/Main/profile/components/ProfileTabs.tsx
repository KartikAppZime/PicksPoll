import type { ProfileTab } from "../page";

const tabs: { label: string; value: ProfileTab }[] = [
  { label: "Overview", value: "overview" },
  { label: "Picks", value: "picks" },
  { label: "Polls Voted", value: "voted" },
  { label: "Comments", value: "comments" },
  { label: "Saved", value: "saved" },
  { label: "Activity", value: "activity" },
];

type Props = {
  activeTab: ProfileTab;
  setActiveTab: (tab: ProfileTab) => void;
};

export default function ProfileTabs({ activeTab, setActiveTab }: Props) {
  return (
    <div className="mt-4 rounded-2xl border border-[#E8ECF7] bg-white px-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div className="flex h-[58px] items-end gap-10 overflow-x-auto text-sm font-bold text-[#43507f]">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`h-full whitespace-nowrap border-b-[3px] ${
              activeTab === tab.value
                ? "border-[#0d64ff] text-[#0d64ff]"
                : "border-transparent"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}