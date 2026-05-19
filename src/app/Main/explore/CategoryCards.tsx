import {
  FaBriefcase,
  FaDesktop,
  FaDollarSign,
  FaFilm,
  FaHeart,
} from "react-icons/fa";
import { FaEnvira } from "react-icons/fa6";

const categories = [
  {
    title: "Work & Career",
    count: "12.4K picks",
    icon: FaBriefcase,
    color: "text-blue-500",
  },
  {
    title: "Technology",
    count: "9.8K picks",
    icon: FaDesktop,
    color: "text-blue-400",
  },
  {
    title: "Lifestyle",
    count: "8.6K picks",
    icon: FaEnvira,
    color: "text-green-500",
  },
  {
    title: "Health & Fitness",
    count: "6.2K picks",
    icon: FaHeart,
    color: "text-red-400",
  },
  {
    title: "Entertainment",
    count: "5.7K picks",
    icon: FaFilm,
    color: "text-purple-400",
  },
  {
    title: "Finance",
    count: "4.9K picks",
    icon: FaDollarSign,
    color: "text-yellow-500",
  },
];

export default function CategoryCards() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-gray-900">
          Browse Categories
        </h2>
        <a href="#" className="text-[13px] font-semibold text-blue-600">
          View all
        </a>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.title}
              className="flex min-w-[160px] cursor-pointer items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 transition hover:border-gray-300 hover:shadow-md"
            >
              <Icon className={`text-lg ${category.color}`} />

              <div>
                <div className="mb-1 text-[13px] font-bold leading-none text-gray-900">
                  {category.title}
                </div>
                <div className="text-[11px] leading-none text-gray-500">
                  {category.count}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}