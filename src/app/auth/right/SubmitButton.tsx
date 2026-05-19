import React from "react";

interface SubmitButtonProps {
  label: string;
  onClick: () => void;
  loading?: boolean;
}

export default function SubmitButton({ label, onClick, loading }: SubmitButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-blue-200 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {loading ? (
        <svg className="animate-spin w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : null}
      {label}
    </button>
  );
}