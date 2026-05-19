"use client";
import React, { useState } from "react";
import LeftSection from "./left/LeftSection";
import RightSection from "./right/RightSection";

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl min-h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left - changes subtly based on active tab */}
        <div className="bg-gradient-to-br from-blue-50 to-white hidden md:block">
          <LeftSection mode={activeTab} />
        </div>

        {/* Right - auth card */}
        <div className="bg-white">
          <RightSection activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </div>
    </div>
  );
}