import React from "react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-8 h-8">
        <div className="absolute inset-0 bg-blue-600 rounded-full opacity-80" />
        <div className="absolute top-1 left-1 w-4 h-4 bg-blue-400 rounded-full opacity-60" />
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-blue-800 rounded-full opacity-80" />
      </div>
      <span className="text-xl font-bold text-gray-900 tracking-tight">
        Picks<span className="text-blue-600">pool</span>
      </span>
    </div>
  );
}