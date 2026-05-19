import Link from "next/link";

export default function EditProfileHeader() {
  return (
    <>
      <Link href="/profile" className="mb-6 inline-block text-sm font-bold">
        ← Back
      </Link>

      <h1 className="text-[32px] font-extrabold">Edit Profile</h1>

      <p className="mt-2 text-sm font-semibold text-[#63709A]">
        Update your information and let the community know you better.
      </p>
    </>
  );
}