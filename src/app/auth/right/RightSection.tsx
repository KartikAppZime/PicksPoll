import React from "react";
import AuthCard from "./AuthCard";

interface RightSectionProps {
  activeTab: "signin" | "signup";
  onTabChange: (tab: "signin" | "signup") => void;
}

export default function RightSection({ activeTab, onTabChange }: RightSectionProps) {
  return (
    <div className="flex items-center justify-center h-full px-8 py-10">
      <AuthCard activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}