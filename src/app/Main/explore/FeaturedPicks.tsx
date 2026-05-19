import { FaCheckCircle, FaChevronRight } from "react-icons/fa";

const picks = [
  {
    category: "Work & Career",
    time: "2d left",
    title: "Remote work: freedom or isolation?",
    desc: "Which one describes your experience better?",
    author: "Mike Johnson",
    votes: "1.8K",
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80",
  },
  {
    category: "Technology",
    time: "5d left",
    title: "AI will replace more jobs than it creates.",
    desc: "Do you agree with this statement?",
    author: "Arjun Mehra",
    votes: "1.5K",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80",
  },
  {
    category: "Lifestyle",
    time: "1d left",
    title: "Do you prefer city life or small town life?",
    desc: "Where do you see yourself happier?",
    author: "Sarah Chen",
    votes: "987",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
  },
];

export default function FeaturedPicks() {
  return (
    <section className="mb-10">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-[18px] font-bold text-gray-950">Featured Picks</h2>
        <a className="text-[13px] font-bold text-[#0060FF]" href="#">
          View all
        </a>
      </div>

      <div className="relative grid grid-cols-3 gap-5">
        {picks.map((pick) => (
          <div
            key={pick.title}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="relative h-[130px]">
              <img
                src={pick.img}
                alt={pick.title}
                className="h-full w-full object-cover"
              />

              <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-gray-700 backdrop-blur">
                {pick.category}
              </span>

              <span className="absolute right-4 top-4 rounded-full bg-black/30 px-3 py-1 text-[11px] font-bold text-white">
                {pick.time}
              </span>
            </div>

            <div className="p-5">
              <h3 className="mb-2 min-h-[44px] text-[16px] font-bold leading-snug text-gray-950">
                {pick.title}
              </h3>

              <p className="mb-6 min-h-[34px] text-[13px] font-medium leading-snug text-gray-500">
                {pick.desc}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px] font-medium text-gray-500">
                  <img
                    src="https://i.pravatar.cc/150?img=13"
                    className="h-5 w-5 rounded-full"
                    alt=""
                  />
                  <span>{pick.author}</span>
                  <FaCheckCircle className="text-[#0060FF]" />
                  <span>•</span>
                  <span>{pick.votes} votes</span>
                </div>

                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-[6px] border-gray-200">
                  <div className="absolute inset-[-6px] rounded-full border-[6px] border-[#0060FF] border-l-gray-200" />
                  <span className="relative text-[12px] font-bold text-[#0060FF]">
                    {pick.votes}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button className="absolute -right-5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white shadow">
          <FaChevronRight className="text-gray-600" />
        </button>
      </div>
    </section>
  );
}