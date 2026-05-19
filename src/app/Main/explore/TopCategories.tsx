import {
  FaBriefcase,
  FaDesktop,
  FaDollarSign,
  FaFilm,
  FaGraduationCap,
  FaHeart,
  FaRegFutbol,
} from "react-icons/fa";
import { FaEnvira } from "react-icons/fa6";

const categories = [
  ["Work & Career", "12.4K picks", FaBriefcase, "bg-purple-100 text-blue-600"],
  ["Technology", "9.8K picks", FaDesktop, "bg-blue-100 text-blue-600"],
  ["Lifestyle", "8.6K picks", FaEnvira, "bg-green-100 text-green-600"],
  ["Health & Fitness", "6.2K picks", FaHeart, "bg-red-100 text-red-500"],
  ["Entertainment", "5.7K picks", FaFilm, "bg-purple-100 text-purple-600"],
  ["Finance", "4.9K picks", FaDollarSign, "bg-yellow-100 text-yellow-600"],
  ["Education", "3.7K picks", FaGraduationCap, "bg-sky-100 text-sky-600"],
  ["Sports", "3.2K picks", FaRegFutbol, "bg-green-100 text-green-600"],
] as const;

export default function TopCategories() {
  return (
    <section className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[18px] font-bold text-gray-950">
          Top Categories
        </h3>
        <a href="#" className="text-[13px] font-bold text-[#0060FF]">
          View all
        </a>
      </div>

      <div className="space-y-5">
        {categories.map(([title, count, Icon, styles]) => (
          <div key={title} className="flex cursor-pointer items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${styles}`}
            >
              <Icon />
            </div>

            <div>
              <h4 className="text-[15px] font-bold text-gray-950">{title}</h4>
              <p className="text-[13px] font-medium text-gray-500">{count}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}