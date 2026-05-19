import React from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center gap-1 min-w-[80px]">
      <div className="w-8 h-8 flex items-center justify-center text-blue-600">
        {icon}
      </div>
      <span className="text-xs font-semibold text-gray-800">{title}</span>
      <span className="text-[10px] text-gray-400 leading-tight">{description}</span>
    </div>
  );
}