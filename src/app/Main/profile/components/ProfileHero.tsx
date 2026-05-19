import Link from "next/link";

import {
  FaCamera,
  FaCheck,
  FaEllipsisH,
  FaMapMarkerAlt,
  FaRegCalendarAlt,
  FaShare,
} from "react-icons/fa";

import { profileStats, user } from "../profileDate";

export default function ProfileHero() {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#E8ECF7] bg-white shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div
        className="relative h-[234px] bg-cover bg-center"
        style={{ backgroundImage: `url(${user.banner})` }}
      >
        <button className="absolute right-4 top-7 flex h-9 items-center gap-2 rounded-lg bg-[#081d45]/90 px-5 text-xs font-bold text-white">
          <FaCamera />
          Edit Banner
        </button>
      </div>

      <div className="relative px-6 pb-6 pt-12 lg:px-10">
        <div className="absolute -top-[116px] left-6 h-[152px] w-[152px] rounded-full border-[7px] border-white bg-white shadow-[0_14px_45px_rgba(30,55,120,0.08)] lg:left-9">
          <img
            src={user.avatar}
            alt={user.name}
            className="h-full w-full rounded-full object-cover"
          />

          <span className="absolute bottom-5 right-0 h-6 w-6 rounded-full border-4 border-white bg-[#20c968]" />

          {/* <button className="absolute bottom-7 left-[130px] hidden h-8 w-[142px] items-center justify-center gap-2 rounded-lg bg-[#081d45]/95 text-xs font-bold text-white lg:flex">
            <FaCamera />
            Edit Picture
          </button> */}
        </div>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="pt-4 lg:pt-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[28px] font-black tracking-tight">
                {user.name}
              </h2>

              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#0d64ff] text-xs text-white">
                <FaCheck />
              </span>
            </div>

            <p className="mt-1 text-sm font-medium text-[#69729a]">
              {user.username}
            </p>

            <p className="mt-3 max-w-[760px] text-[14px] font-semibold text-[#39416e]">
              {user.bio}
            </p>

            <div className="mt-4 flex flex-wrap gap-5 text-xs font-semibold text-[#69729a]">
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt />
                {user.location}
              </span>

              <span className="flex items-center gap-2">
                <FaRegCalendarAlt />
                Joined {user.joined}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="flex h-9 items-center gap-2 rounded-lg border border-[#E8ECF7] bg-white px-4 text-xs font-bold">
              <FaShare />
              Share Profile
            </button>

            <Link
              href="/Main/profile/edit"
              className="flex h-9 items-center gap-2 rounded-lg bg-[#0d64ff] px-5 text-xs font-bold text-white"
            >
              ✎ Edit Profile
            </Link>

            <button className="grid h-9 w-10 place-items-center rounded-lg border border-[#E8ECF7]">
              <FaEllipsisH />
            </button>
          </div>
        </div>

        <div className="mt-7 grid max-w-[520px] grid-cols-2 gap-4 md:grid-cols-4 md:divide-x md:divide-[#E8ECF7]">
          {profileStats.map((stat, index) => (
            <div key={stat.label} className={index > 0 ? "md:pl-8" : ""}>
              <b className="block text-lg">{stat.value}</b>
              <span className="text-xs font-bold text-[#69729a]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}