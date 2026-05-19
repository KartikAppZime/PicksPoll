import React from "react";

export default function TrendingCard() {
  const avatars = ["🧑", "👩", "👦", "👱", "🧔"];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 w-[200px] border border-gray-100">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
        <span className="text-xs font-semibold text-gray-700">Trending Pool</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {avatars.map((avatar, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-blue-300 border-2 border-white flex items-center justify-center text-xs"
            >
              {avatar}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1 text-blue-600 text-xs font-semibold cursor-pointer hover:gap-2 transition-all">
          <span>+126</span>
        </div>
      </div>
      <button className="mt-3 text-xs text-blue-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
        Join Pool
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}