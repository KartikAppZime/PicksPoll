import React from "react";

interface AuthTabsProps {
  activeTab: "signin" | "signup";
  onTabChange: (tab: "signin" | "signup") => void;
}

export default function AuthTabs({ activeTab, onTabChange }: AuthTabsProps) {
  return (
    <div className="flex border-b border-gray-200 mb-6">
      <button
        onClick={() => onTabChange("signin")}
        className={`flex-1 pb-3 text-sm font-semibold transition-all duration-200 ${
          activeTab === "signin"
            ? "text-blue-600 border-b-2 border-blue-600"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        Sign In
      </button>
      <button
        onClick={() => onTabChange("signup")}
        className={`flex-1 pb-3 text-sm font-semibold transition-all duration-200 ${
          activeTab === "signup"
            ? "text-blue-600 border-b-2 border-blue-600"
            : "text-gray-400 hover:text-gray-600"
        }`}
      >
        Sign Up
      </button>
    </div>
  );
}