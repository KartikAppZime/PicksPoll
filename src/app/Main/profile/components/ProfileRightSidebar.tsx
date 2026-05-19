import { FaCalendarAlt, FaGlobe, FaLinkedin } from "react-icons/fa";

import { user } from "../profileDate";

import StatCard from "../cards/StatCard";
import TopicCard from "../cards/TopicCard";

export default function ProfileRightSidebar() {
  return (
    <aside className="space-y-4 xl:sticky xl:top-6">
      <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
        <h3 className="mb-5 text-lg font-black">About</h3>

        <p className="mb-5 text-sm font-semibold leading-6 text-[#59628f]">
          Passionate about productivity, design and technology. I love exploring
          new ideas and learning from this amazing community.
        </p>

        <div className="space-y-4 text-sm font-bold text-[#0d64ff]">
          <p className="flex items-center gap-3">
            <FaGlobe />
            {user.website}
          </p>

          <p className="flex items-center gap-3">
            <FaLinkedin />
            {user.linkedin}
          </p>

          <p className="flex items-center gap-3 text-[#69729a]">
            <FaCalendarAlt />
            Joined {user.joined}
          </p>
        </div>
      </section>

      <StatCard />

      <TopicCard />

    </aside>
  );
}