import { FaChevronRight } from "react-icons/fa";

const items = [
  {
    title: "Change Password",
    desc: "Update your password to keep your account secure.",
  },
  {
    title: "Deactivate Account",
    desc: "Temporarily disable your account.",
  },
  {
    title: "Delete Account",
    desc: "Permanently delete your account and all data.",
  },
];

export default function AccountManagement() {
  return (
    <div className="rounded-2xl border border-[#E8ECF7] bg-white p-5 shadow-[0_10px_28px_rgba(108,77,255,0.06)] sm:p-6">
      <h3 className="mb-5 text-[18px] font-extrabold">
        Account Management
      </h3>

      <div className="divide-y divide-[#e7ebf6]">
        {items.map((item) => (
          <div key={item.title} className="flex justify-between gap-4 py-4">
            <div>
              <h4 className="text-sm font-bold">{item.title}</h4>
              <p className="mt-1 text-xs text-[#566084] sm:text-sm">
                {item.desc}
              </p>
            </div>
            <span><FaChevronRight className="text-xs text-gray-400" /></span>
          </div>
        ))}
      </div>
    </div>
  );
}