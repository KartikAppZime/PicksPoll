import React from "react";

export default function GraphCard() {
  // Simple SVG sparkline points
  const points = "0,40 20,35 40,42 60,25 80,30 100,15 120,20 140,10 160,18";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 w-[220px] border border-gray-100 mt-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-600">Top Pick</span>
        <div className="flex flex-col items-end">
          <span className="text-2xl font-bold text-gray-900">82%</span>
          <span className="text-[10px] text-gray-400">Win Rate</span>
        </div>
      </div>
      <svg viewBox="0 0 160 50" className="w-full h-10" preserveAspectRatio="none">
        <defs>
          <linearGradient id="graphGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          points={points}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon
          points={`0,50 ${points} 160,50`}
          fill="url(#graphGrad)"
        />
      </svg>
      <div className="flex items-center gap-1 mt-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" className="w-3 h-3">
          <polyline points="18 15 12 9 6 15" />
        </svg>
        <span className="text-[10px] text-green-500 font-semibold">+12% this week</span>
      </div>
    </div>
  );
}