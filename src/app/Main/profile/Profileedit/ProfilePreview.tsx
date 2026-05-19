import { FaCheck, FaMapMarkerAlt, FaRegCalendarAlt } from "react-icons/fa";

export default function ProfilePreview() {
  return (
    <aside className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-sm xl:sticky xl:top-6">
      <h2 className="text-xl font-extrabold">Profile Preview</h2>

      <p className="mt-2 text-sm font-semibold text-[#63709A]">
        This is how your profile will appear to others.
      </p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-[#E8ECF7] bg-white">
        <div className="h-[140px] bg-gradient-to-r from-[#DDE8FF] to-[#AFC6FF]" />

        <div className="px-6 pb-6">
          <img
            src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=200&q=90"
            className="-mt-16 h-32 w-32 rounded-full border-4 border-white object-cover"
            alt="Profile"
          />

          <div className="mt-4 flex items-center gap-2">
            <h3 className="text-3xl font-extrabold">Arjun Mehra</h3>

            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0061FF] text-xs text-white">
              <FaCheck />
            </span>
          </div>

          <p className="mt-1 text-sm font-bold text-[#63709A]">@arjunmehra</p>

          <p className="mt-4 text-sm font-semibold text-[#39416E]">
            Productivity nerd 🚀 | Building better habits
          </p>

          <p className="mt-3 text-sm font-semibold text-[#39416E]">
            I love polls, data & meaningful conversations.
          </p>

          <div className="mt-5 flex flex-wrap gap-6 text-sm font-semibold text-[#63709A]">
            <span className="flex items-center gap-2">
              <FaMapMarkerAlt />
              Bangalore, India
            </span>

            <span className="flex items-center gap-2">
              <FaRegCalendarAlt />
              Joined May 2023
            </span>
          </div>

          <div className="mt-8 grid grid-cols-4 divide-x divide-[#E8ECF7] text-center">
            {[
              ["128", "Picks"],
              ["2.4K", "Followers"],
              ["312", "Following"],
              ["42", "Badges"],
            ].map(([value, label]) => (
              <div key={label}>
                <b className="text-xl">{value}</b>
                <p className="mt-1 text-xs font-bold text-[#63709A]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}