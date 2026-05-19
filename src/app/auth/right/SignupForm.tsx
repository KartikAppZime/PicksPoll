"use client";
import React, { useState } from "react";
import InputField from "./InputFiels";
import SubmitButton from "./SubmitButton";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = () => {
    if (!username || !email || !dob || !password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/home");
    }, 1200);
  };

  return (
    <div>
      <InputField
        label="Username"
        placeholder="@username"
        value={username}
        onChange={setUsername}
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        }
      />
      <InputField
        label="Email address"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={setEmail}
        icon={
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        }
      />
      <div className="mb-4">
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Date of birth
        </label>
        <input
          type="text"
          placeholder="DD / MM / YYYY"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="w-full border border-gray-200 rounded-lg py-2.5 px-4 text-sm text-gray-800 placeholder-gray-400 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
        <p className="text-[10px] text-gray-400 mt-1">You must be 18 or over</p>
      </div>
      <InputField
        label="Password"
        placeholder="Min 4 characters"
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
      <SubmitButton label="Create Account" onClick={handleCreate} loading={loading} />
    </div>
  );
}