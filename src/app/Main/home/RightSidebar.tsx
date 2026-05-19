"use client";

import { useState } from "react";

const trending = [
  "Which productivity app do you swear by?",
  "Remote work: freedom or isolation?",
  "AI will replace more jobs than it creates.",
  "Which social platform is the most toxic?",
  "Do you prefer city life or small town life?",
];
const people = [
  ["Arjun Mehra", "@arjunmehra", "12"],
  ["Sarah Chen", "@sarah.chen", "5"],
  ["Priya Sharma", "@priyasharma", "9"],
];

export default function RightSidebar() {
  const [followed, setFollowed] = useState<string[]>([]);

  const toggleFollow = (name: string) => {
    setFollowed((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name],
    );
  };

  return (
    <aside className="hidden h-full w-[320px] shrink-0 space-y-5 overflow-y-auto border-l border-gray-200 bg-[#FAFAFA] p-6 xl:block">
      {/* Trending */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5">
        <Header title="Trending Picks" />

        <div className="space-y-5">
          {trending.map((item, index) => (
            <div key={item} className="flex cursor-pointer items-start gap-3">
              <span className="w-5 text-sm font-bold text-gray-400">
                {index + 1}
              </span>

              <div>
                <h4 className="text-[14px] font-semibold leading-tight text-gray-900 hover:text-blue-600">
                  {item}
                </h4>

                <p className="mt-1 text-[12px] text-gray-500">
                  {(2.1 - index * 0.3).toFixed(1)}K votes
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Follow */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5">
        <Header title="Who to follow" />

        <div className="space-y-4">
          {people.map(([name, handle, img]) => {
            const isFollowing = followed.includes(name);

            return (
              <div
                key={name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={`https://i.pravatar.cc/150?img=${img}`}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover"
                  />

                  <div>
                    <div className="text-[14px] font-semibold text-gray-900">
                      {name}
                    </div>

                    <div className="text-[12px] text-gray-500">
                      {handle}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toggleFollow(name)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${
                    isFollowing
                      ? "border border-gray-300 bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600"
                      : "border border-blue-600 text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  {isFollowing ? "Unfollow" : "Follow"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories */}
      <section className="rounded-2xl border border-gray-200 bg-white p-5">
        <Header title="Categories" />

        <div className="flex flex-wrap gap-2">
          {["Work & Career", "Lifestyle", "Technology"].map((category) => (
            <span
              key={category}
              className="cursor-pointer rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-[13px] font-medium text-gray-700 hover:bg-gray-100"
            >
              {category}
            </span>
          ))}
        </div>
      </section>
    </aside>
  );
}

function Header({ title }: { title: string }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <h3 className="text-[16px] font-bold text-gray-900">{title}</h3>

      <a href="#" className="text-[13px] font-semibold text-blue-600">
        View all
      </a>
    </div>
  );
}