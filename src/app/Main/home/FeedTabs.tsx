import { FaChevronDown } from "react-icons/fa";

export default function FeedTabs() {
  return (
    <div className="sticky top-0 z-100 -mx-4 flex items-end justify-between border-b border-gray-200 bg-[#FAFAFA] px-4 pt-2 sm:mx-0 sm:px-0">
      <div className="flex gap-6">
        <button className="border-b-2 border-[#0060FF] px-1 pb-3 font-semibold text-gray-900">
          For You
        </button>
        <button className="px-1 pb-3 font-medium text-gray-500 hover:text-gray-800">
          Following
        </button>
      </div>
    </div>
  );
}