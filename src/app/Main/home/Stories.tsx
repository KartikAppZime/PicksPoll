import { FaPlus } from "react-icons/fa";

const stories = [
  { name: "Your story", img: "11", own: true },
  { name: "Arjun Mehra", img: "12", active: true },
  { name: "Sarah Chen", img: "5", active: true },
  { name: "Priya Sharma", img: "9", active: true },
  { name: "Mike Johnson", img: "13" },
  { name: "Ayesha Nadeem", img: "20" },
  { name: "Jalen Brunson", img: "33" },
];

export default function Stories() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-[15px] font-bold">Stories</h2>
        <a href="#" className="text-xs font-semibold text-blue-600">
          View all
        </a>
      </div>

      <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-2">
        {stories.map((story) => (
          <div
            key={story.name}
            className="flex shrink-0 cursor-pointer flex-col items-center gap-1.5"
          >
            <div
              className={`relative h-16 w-16 rounded-full p-[2px] ${
                story.active
                  ? "bg-gradient-to-tr from-blue-500 to-blue-600"
                  : "border border-gray-200 bg-gray-200"
              }`}
            >
              <div className="h-full w-full rounded-full bg-white p-[2px]">
                <img
                  src={`https://i.pravatar.cc/150?img=${story.img}`}
                  alt={story.name}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {story.own && (
                <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#0060FF] text-white">
                  <FaPlus className="text-[10px]" />
                </div>
              )}
            </div>

            <span className="w-16 truncate text-center text-[11px] font-medium text-gray-600">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}