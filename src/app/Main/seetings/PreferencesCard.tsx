import { FaChevronRight } from "react-icons/fa";

const preferences = [
  ["Language", "English"],
  ["Timezone", "(GMT +05:30) India Standard Time"],
  ["Content Language", "English"],
  ["Email Notifications", "On"],
];

export default function PreferencesCard() {
  return (
    <section className="rounded-[18px] border border-[#E8ECF7] bg-white p-5 shadow-[0_18px_45px_rgba(30,42,92,0.06)] sm:p-6">
      <h3 className="mb-5 text-lg font-extrabold">
        Preferences Quick View
      </h3>

      <div className="divide-y divide-[#eef2fb] text-[15px]">
        {preferences.map(([title, value]) => (
          <div key={title} className="flex justify-between py-4">
            <div>
              <b>{title}</b>
              <p className="mt-1 text-[#566084]">{value}</p>
            </div>
            <span><FaChevronRight className="text-xs text-gray-400" /></span>
          </div>
        ))}
      </div>
    </section>
  );
}