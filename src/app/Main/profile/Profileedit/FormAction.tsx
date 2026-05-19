import Link from "next/link";

export default function FormActions() {
  return (
    <div className="mt-6 flex justify-end gap-4">
      <Link
        href="/profile"
        className="flex h-12 items-center rounded-xl border border-[#E8ECF7] px-8 font-bold"
      >
        Cancel
      </Link>

      <button className="h-12 rounded-xl bg-[#0061FF] px-8 font-bold text-white">
        ✓ Save Changes
      </button>
    </div>
  );
}