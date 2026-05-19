import {
  FaBell,
  FaDatabase,
  FaLock,
  FaMoon,
  FaPalette,
  FaQuestionCircle,
  FaShieldAlt,
  FaSlidersH,
  FaUser,
  FaUserSlash,
} from "react-icons/fa";

const tabs = [
  {
    label: "Account",
    icon: FaUser,
  },
  {
    label: "Security",
    icon: FaShieldAlt,
  },
  {
    label: "Privacy",
    icon: FaLock,
  },
  {
    label: "Notifications",
    icon: FaBell,
  },
  {
    label: "Preferences",
    icon: FaSlidersH,
  },
  {
    label: "Blocked Users",
    icon: FaUserSlash,
  },
  {
    label: "Appearance",
    icon: FaPalette,
  },
  {
    label: "Data & Storage",
    icon: FaDatabase,
  },
  {
    label: "Help & Support",
    icon: FaQuestionCircle,
  },
];

export default function SettingsTabs() {
  return (
    <aside className="border-[#E8ECF7] lg:border-r lg:pr-4">
      <div className="grid grid-cols-2 gap-2 overflow-x-auto md:grid-cols-3 lg:grid-cols-1">
        {tabs.map((tab, index) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.label}
              className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-4 py-3 text-left text-[14px] font-bold transition ${
                index === 0
                  ? "bg-[#EEF2FF] text-[#4F6BFF]"
                  : "text-[#566084] hover:bg-[#F7F8FF]"
              }`}
            >
              <Icon className="text-[16px]" />

              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}