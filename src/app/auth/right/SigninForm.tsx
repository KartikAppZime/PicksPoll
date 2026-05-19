"use client";
import React, { useState } from "react";
import InputField from "./InputFiels";
import SubmitButton from "./SubmitButton";
import { useRouter } from "next/navigation";

export default function SigninForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignIn = () => {
    if (!email || !password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/home");
    }, 1200);
  };

  return (
    <div>
      <InputField
        label="Email address"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={setEmail}
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        }
      />
      <InputField
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChange={setPassword}
        showToggle
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        }
      />
      <div className="flex items-center justify-between mb-5">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="w-3.5 h-3.5 accent-blue-600"
          />
          <span className="text-xs text-gray-600">Remember me</span>
        </label>
        <button className="text-xs text-blue-600 font-semibold hover:underline">
          Forgot password?
        </button>
      </div>
      <SubmitButton label="Sign In" onClick={handleSignIn} loading={loading} />
    </div>
  );
}