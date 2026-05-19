import React from "react";

interface HeroContentProps {
  mode: "signin" | "signup";
}

export default function HeroContent({ mode }: HeroContentProps) {
  return (
    <div className="mb-8">
      {mode === "signin" ? (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-3">
            WELCOME TO PICKSPOOL
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Smart picks.
            <br />
            <span className="text-blue-600">Endless possibilities.</span>
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
            Create or join pools, share your picks, and discover what others are
            picking.
          </p>
        </>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-500 mb-3">
            • See what people are picking in real time.
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            Smart <span className="text-blue-600">picks.</span>
            <br />
            Trusted <span className="text-blue-600">opinions.</span>
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
            Create an account to join pools, share your picks, and discover
            what others are picking.
          </p>
        </>
      )}
    </div>
  );
}