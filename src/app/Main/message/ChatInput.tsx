export default function ChatInput() {
  return (
    <div className="flex h-[84px] items-center gap-5 border-t border-[#edf0f7] bg-white px-6">
      <button className="text-3xl text-[#6f7aa5]">@</button>

      <div className="flex h-[52px] flex-1 items-center rounded-full border border-[#edf0f7] bg-[#fafbff] px-5">
        <input
          placeholder="Type a message..."
          className="w-full bg-transparent text-[14px] outline-none"
        />

        <div className="flex items-center gap-5 text-2xl text-[#7a84ae]">
          ☺
        </div>
      </div>

      <button className="h-12 w-12 rounded-full bg-[#0061ff] text-xl text-white shadow-lg shadow-blue-200">
        ➤
      </button>
    </div>
  );
}