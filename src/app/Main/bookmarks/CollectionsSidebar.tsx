import {
  FaBookmark,
  FaBriefcase,
  FaCalendarAlt,
  FaClock,
  FaCog,
  FaDesktop,
  FaLightbulb,
  FaPalette,
  FaUser,
} from "react-icons/fa";

const collections = [
  {
    name: "All Bookmarks",
    count: 42,
    icon: FaBookmark,
    active: true,
  },
  {
    name: "Work & Productivity",
    count: 12,
    icon: FaBriefcase,
  },
  {
    name: "Design Inspiration",
    count: 8,
    icon: FaLightbulb,
  },
  {
    name: "Technology",
    count: 7,
    icon: FaDesktop,
  },
  {
    name: "Lifestyle",
    count: 6,
    icon: FaCalendarAlt,
  },
  {
    name: "Interesting People",
    count: 5,
    icon: FaUser,
  },
  {
    name: "Saved for later",
    count: 4,
    icon: FaClock,
  },
];

export default function CollectionsSidebar() {
  return (
    <aside className="border-t border-[#E8ECF7] p-5 sm:p-7 xl:sticky xl:top-6 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto xl:border-l xl:border-t-0 xl:p-4 xl:pt-7">
      <div className="flex items-center justify-between rounded-xl border border-[#E8ECF7] bg-white p-4">
        <h3 className="text-[17px] font-medium">Collections</h3>
        <button className="font-medium text-[#005dff]">+ New</button>
      </div>

      <div className="mt-5 space-y-3 text-[14px] font-medium text-[#29345f]">
        {collections.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.name}
              href="#"
              className={`flex h-[58px] items-center justify-between rounded-lg px-4 ${
                item.active
                  ? "bg-[#005dff]/10 text-[#005dff]"
                  : "hover:bg-[#F7F9FF]"
              }`}
            >
              <span className="flex items-center gap-4">
                <Icon
                  className={`text-[18px] ${
                    item.active ? "text-[#005dff]" : "text-[#63709A]"
                  }`}
                />
                {item.name}
              </span>

              <span className={item.active ? "text-[#005dff]" : "text-[#63709A]"}>
                {item.count}
              </span>
            </a>
          );
        })}
      </div>

      <button className="mt-6 flex h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#005dff]/10 font-extrabold text-[#005dff]">
        <FaCog />
        Manage Collections
      </button>
    </aside>
  );
}