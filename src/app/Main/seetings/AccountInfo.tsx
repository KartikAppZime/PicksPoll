import { FaCheck } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";

const info = [
  ["Name", "Arjun Mehra"],
  ["Username", "@arjunmehra"],
  ["Email", "arjunmehra@email.com"],
  ["Location", "Bangalore, India"],
  ["Joined", "May 2023"],
];

export default function AccountInfo() {
  return (
    <div className="rounded-2xl border border-[#E8ECF7] bg-white p-5 shadow-[0_10px_28px_rgba(108,77,255,0.06)] sm:p-6">
      <h3 className="mb-6 text-[18px] font-extrabold">
        Account Information
      </h3>

      <div className="mb-7 overflow-hidden rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative h-[104px] w-[104px] shrink-0">
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              className="h-[104px] w-[104px] rounded-full object-cover shadow-lg ring-4 ring-white"
              alt="Arjun Mehra"
            />
            <button className="absolute bottom-1 right-1 grid h-8 w-8 place-items-center rounded-full border border-[#E8ECF7] bg-white text-sm text-[#6C4DFF] shadow">
              ⌾
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-[26px] font-extrabold leading-none tracking-[-0.02em]">
                Arjun Mehra
              </h4>

             <span className="grid h-5 w-5 place-items-center rounded-full bg-[#005dff] text-[10px] text-white">
  <FaCheck />
</span>

              <button className="hidden h-10 items-center justify-center rounded-xl border border-[#E8ECF7] bg-white px-5 text-[13px] font-extrabold hover:bg-[#F7F8FF] sm:inline-flex">
                Edit Profile
              </button>
            </div>

            <p className="mt-2 text-sm font-semibold text-[#63709A]">
              @arjunmehra
            </p>

            <p className="mt-3 max-w-[520px] text-[14px] leading-6 text-[#566084]">
              Productivity nerd | Building better habits | Love polls, data &
              meaningful conversations.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#E8ECF7] bg-white px-3 py-1 text-xs font-bold text-[#566084]">
                Bangalore, India
              </span>
              <span className="rounded-full border border-[#E8ECF7] bg-white px-3 py-1 text-xs font-bold text-[#566084]">
                Joined May 2023
              </span>
            </div>
          </div>

          <button className="h-10 rounded-xl border border-[#E8ECF7] bg-white px-5 text-[13px] font-extrabold sm:hidden">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#E8ECF7] text-[14px]">
        {info.map(([label, value]) => (
          <div
            key={label}
            className="grid grid-cols-[100px_minmax(0,1fr)_20px] gap-3 border-b border-[#eef2fb] px-4 py-4 last:border-b-0 hover:bg-[#F7F8FF] sm:grid-cols-[130px_minmax(0,1fr)_20px]"
          >
            <span className="font-extrabold text-[#566084]">{label}</span>
            <span className="truncate font-semibold">{value}</span>
            <span><FaChevronRight className="text-xs text-gray-400" /></span>
          </div>
        ))}
      </div>
    </div>
  );
}