export default function CreatePickHeader() {
  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-[27px] font-extrabold tracking-[-0.5px]">
          Create a new pick
        </h1>
        <p className="mt-2 text-[13px] text-[#6f77a4]">
          Share your question and get real opinions from the community.
        </p>
      </div>

      <div className="flex items-center gap-2 text-[13px] font-semibold">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#18bfa0] text-[10px] text-white">
          ✓
        </span>
        Saved as draft
      </div>
    </div>
  );
}