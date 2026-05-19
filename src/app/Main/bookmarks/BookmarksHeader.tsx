import { FaSearch } from "react-icons/fa";

export default function BookmarksHeader() {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <h2 className="text-[30px] font-extrabold leading-none tracking-[-0.03em]">
          Bookmarks
        </h2>
        <p className="mt-3 text-[15px] font-semibold text-[#63709A]">
          Save polls, topics, and people to revisit later.
        </p>
      </div>

      <div className="relative w-full lg:w-[300px] xl:w-[295px]">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7b84a8]" />
        <input
          placeholder="Search bookmarks..."
          className="h-11 w-full rounded-xl border border-[#E8ECF7] bg-white pl-12 pr-4 text-sm font-semibold outline-none placeholder:text-[#63709A]"
        />
      </div>
    </div>
  );
}