import { FaArrowUp } from "react-icons/fa";

const trending = [
  {
    title: "Which productivity app do you swear by?",
    votes: "2.1K votes",
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=100&q=80",
  },
  {
    title: "Remote work: freedom or isolation?",
    votes: "1.8K votes",
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=100&q=80",
  },
  {
    title: "AI will replace more jobs than it creates.",
    votes: "1.5K votes",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=100&q=80",
  },
  {
    title: "Which social platform is the most toxic?",
    votes: "1.2K votes",
    img: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=100&q=80",
  },
  {
    title: "Do you prefer city life or small town life?",
    votes: "987 votes",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=100&q=80",
  },
  {
    title: "Is a 4-day work week actually sustainable?",
    votes: "873 votes",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=100&q=80",
  },
];

export default function TrendingNow() {
  return (
    <section className="mb-10">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-[18px] font-bold text-gray-950">Trending Now</h2>
        <a href="#" className="text-[13px] font-bold text-[#0060FF]">
          View all
        </a>
      </div>

      <div className="grid grid-cols-2 gap-x-12">
        {trending.map((item, index) => (
          <div
            key={item.title}
            className="flex items-center gap-4 border-b border-gray-100 py-3"
          >
            <span className="w-4 text-[14px] font-bold text-gray-700">
              {index + 1}
            </span>

            <img
              src={item.img}
              alt={item.title}
              className="h-12 w-12 rounded-lg object-cover"
            />

            <div className="min-w-0 flex-1">
              <h4 className="truncate text-[14px] font-bold text-gray-950">
                {item.title}
              </h4>
              <p className="mt-1 text-[12px] font-medium text-gray-500">
                {item.votes}
              </p>
            </div>

            <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0060FF]">
              <FaArrowUp className="rotate-45 text-sm" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}