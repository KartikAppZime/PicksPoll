import React from "react";
import Logo from "./Logo";
import HeroContent from "./HeroContent";
import Features from "./Features";
import TrendingCard from "./TrendingCard";
import GraphCard from "./GraphCard";

interface LeftSectionProps {
  mode: "signin" | "signup";
}

export default function LeftSection({ mode }: LeftSectionProps) {
  return (
    <div className="relative flex flex-col justify-between h-full px-10 py-10 overflow-hidden">
      {/* Background decorative circles */}
      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-blue-100 rounded-full opacity-60 blur-2xl pointer-events-none" />
      <div className="absolute top-10 -right-10 w-40 h-40 bg-blue-50 rounded-full opacity-40 pointer-events-none" />

      {/* Logo */}
      <Logo />

      {/* Hero + Features */}
      <div className="mt-10 flex-1 flex flex-col justify-center">
        <HeroContent mode={mode} />
        {mode === "signin" && <Features />}
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-0 mb-4">
        <TrendingCard />
        {mode === "signin" && <GraphCard />}
      </div>
    </div>
  );
}