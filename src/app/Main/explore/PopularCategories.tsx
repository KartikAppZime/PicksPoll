import {
  FaBriefcase,
  FaDesktop,
  FaDollarSign,
  FaFilm,
  FaHeart,
} from "react-icons/fa";
import { FaEnvira } from "react-icons/fa6";

const categories = [
  { title: "Work & Career", count: "12.4K picks", icon: FaBriefcase },
  { title: "Technology", count: "9.8K picks", icon: FaDesktop },
  { title: "Lifestyle", count: "8.6K picks", icon: FaEnvira },
  { title: "Health & Fitness", count: "6.2K picks", icon: FaHeart },
  { title: "Entertainment", count: "5.7K picks", icon: FaFilm },
  { title: "Finance", count: "4.9K picks", icon: FaDollarSign },
];

export default function PopularCategories() {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-[18px] font-bold text-gray-950">
          Popular Categories
        </h2>
        <a href="#" className="text-[13px] font-bold text-[#0060FF]">
          View all
        </a>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {categories.map((cat) => {
          const Icon = cat.icon;

          return (
            <div
              key={cat.title}
              className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-[#0060FF]">
                <Icon />
              </div>

              <div>
                <h4 className="whitespace-nowrap text-[12px] font-bold text-gray-800">
                  {cat.title}
                </h4>
                <p className="text-[11px] font-medium text-gray-500">
                  {cat.count}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}