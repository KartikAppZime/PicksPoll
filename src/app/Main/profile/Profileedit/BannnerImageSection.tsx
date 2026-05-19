import { FaUpload } from "react-icons/fa";

export default function BannerImageSection() {
  return (
    <section className="border-b border-[#E8ECF7] p-6">
      <h3 className="font-extrabold">Banner Image</h3>

      <p className="mt-2 text-sm font-semibold text-[#63709A]">
        This will appear at the top of your profile.
      </p>

      <div className="mt-5 flex h-[110px] items-center rounded-xl bg-gradient-to-r from-[#E5ECFF] to-[#BFD0FF] p-5">
        <button className="flex h-11 items-center gap-2 rounded-xl bg-white px-6 font-bold shadow-sm">
          <FaUpload />
          Change Banner
        </button>
      </div>

      <p className="mt-3 text-sm font-semibold text-[#63709A]">
        Recommended size: 1600 x 400px
      </p>
    </section>
  );
}