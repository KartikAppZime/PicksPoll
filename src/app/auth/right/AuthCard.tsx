import React from "react";
import AuthTabs from "./AuthTabs";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

interface AuthCardProps {
  activeTab: "signin" | "signup";
  onTabChange: (tab: "signin" | "signup") => void;
}

export default function AuthCard({ activeTab, onTabChange }: AuthCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm">
      <div className="mb-6 text-center">
        <h2 className="text-xl font-bold text-gray-900">
          {activeTab === "signin" ? "Welcome back" : "Create account"}
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          {activeTab === "signin"
            ? "Sign in to your PicksPool account"
            : "Join PicksPool today"}
        </p>
      </div>
      <AuthTabs activeTab={activeTab} onTabChange={onTabChange} />
      {activeTab === "signin" ? <LoginForm /> : <SignupForm />}
      <p className="text-[10px] text-gray-400 text-center mt-5 leading-relaxed">
        By joining PicksPool, you agree to our{" "}
        <span className="text-blue-500 cursor-pointer hover:underline">Terms of Service</span>{" "}
        &{" "}
        <span className="text-blue-500 cursor-pointer hover:underline">Privacy Policy</span>
      </p>
    </div>
  );
}