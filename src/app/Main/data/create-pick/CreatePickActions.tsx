export default function CreatePickActions() {
  return (
    <div className="mt-6 flex justify-end gap-4">
      <button className="h-[42px] w-[136px] rounded-lg border border-[#e4e8f4] bg-white text-[13px] font-semibold">
        ⊞ Save as draft
      </button>

      <button className="h-[42px] w-[150px] rounded-lg bg-[#0061ff] text-[13px] font-semibold text-white">
        ➤ Post Pick
      </button>
    </div>
  );
}