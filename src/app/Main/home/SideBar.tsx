"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaBell,
  FaBookmark,
  FaCog,
  FaCompass,
  FaEnvelope,
  FaHome,
  FaPlus,
  FaPlusSquare,
  FaRegUser,
} from "react-icons/fa";

const navItems = [
  { label: "Home", href: "/", icon: FaHome },
  { label: "Explore", href: "/explore", icon: FaCompass },
  // { label: "Create Pick", href: "/create-pick", icon: FaPlusSquare },
  { label: "Messages", href: "/messages", icon: FaEnvelope },
  { label: "Saved", href: "/bookmarks", icon: FaBookmark },
  { label: "Profile", href: "/profile", icon: FaRegUser },
  { label: "Settings", href: "/settings", icon: FaCog },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-gray-200 bg-white lg:flex">
      <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between rounded-xl px-4 py-3 font-medium transition ${isActive
                  ? "bg-[#F2F7FF] font-semibold text-blue-600"
                  : "text-gray-600 hover:bg-gray-50"
                }`}
            >
              <div className="flex items-center gap-4">
                <Icon className="w-6 text-center text-lg" />
                <span className="text-[15px]">{item.label}</span>
              </div>

              {item.badge && (
                <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="px-2 pt-4">
          <Link
            href="/create-pick"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0060FF] py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <FaPlus className="text-sm" />
            <span>Create a Pick</span>
          </Link>
        </div>

        <div className="mx-2 mt-6 rounded-2xl border border-gray-200 bg-[#F8FAFC] p-4">
          <h4 className="text-xs font-bold text-gray-900">
            Get the Pickspool app
          </h4>
          <p className="mt-1 text-[10px] text-gray-500">
            Stay updated and never miss a pick.
          </p>
        </div>
      </nav>

      <div className="space-y-2 p-6 text-[11px] text-gray-400">
        <div>© 2025 Pickspool</div>
        <div className="flex gap-3">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Help</a>
        </div>
      </div>
    </aside>
  );
}