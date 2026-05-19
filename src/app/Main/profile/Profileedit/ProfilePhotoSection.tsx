import { FaTrash, FaUpload } from "react-icons/fa";

export default function ProfilePhotoSection() {
  return (
    <section className="border-b border-[#E8ECF7] p-6">
      <h3 className="font-extrabold">Profile Photo</h3>

      <p className="mt-2 text-sm font-semibold text-[#63709A]">
        This will be displayed on your profile and in the community.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-8">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=200&q=90"
            className="h-28 w-28 rounded-full object-cover"
            alt="Profile"
          />

          <button className="absolute bottom-0 right-0 grid h-8 w-8 place-items-center rounded-full border border-[#E8ECF7] bg-white">
            📷
          </button>
        </div>

        <button className="flex h-11 items-center gap-2 rounded-xl border border-[#E8ECF7] px-6 font-bold">
          <FaUpload />
          Change Photo
        </button>

        <button className="flex h-11 items-center gap-2 px-4 font-bold text-red-500">
          <FaTrash />
          Remove
        </button>
      </div>

      <p className="mt-4 text-sm font-semibold text-[#63709A]">
        JPG, PNG or GIF. Max size of 5MB.
      </p>
    </section>
  );
}