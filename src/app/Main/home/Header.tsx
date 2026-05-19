import {
  FaBell,
  FaChevronDown,
  FaRegComment,
  FaSearch,
} from "react-icons/fa";

export default function Header() {
  return (
    <header className="z-20 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6">
      <div className="flex w-64 items-center gap-2">
        <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-blue-600">
          <div className="absolute -left-1 -top-1 h-4 w-4 rounded-full border-2 border-blue-600" />
          <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-blue-600" />
        </div>
        <span className="text-xl font-bold tracking-tight">Pickspool</span>
      </div>

      <div className="relative hidden max-w-2xl flex-1 px-4 md:block">
        <FaSearch className="absolute left-8 top-1/2 -translate-y-1/2 text-sm text-gray-400" />
        <input
          placeholder="Search polls, topics, people..."
          className="w-full rounded-full border border-transparent bg-gray-100/80 py-2.5 pl-10 pr-4 text-sm placeholder-gray-500 transition hover:bg-gray-100 focus:border-blue-300 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center justify-end gap-5">
        {/* <span className="hidden cursor-pointer text-sm font-medium text-gray-700 hover:text-black lg:block">
          Explore
        </span> */}

        {/* <FaRegComment className="cursor-pointer text-[20px] text-gray-600 hover:text-black" /> */}

        <div className="relative cursor-pointer">
          <FaBell className="text-[24px] text-gray-600 hover:text-black" />
          <span className="absolute -right-1.5 -top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-white bg-blue-600 text-[10px] font-bold text-white">
            3
          </span>
        </div>

        <div className="flex cursor-pointer items-center gap-1">
          <img
            src="https://i.pravatar.cc/150?img=11"
            alt="Profile"
            className="h-10 w-10 rounded-full object-cover"
          />
          <FaChevronDown className="ml-1 text-[14px] text-gray-400" />
        </div>
      </div>
    </header>
  );
}