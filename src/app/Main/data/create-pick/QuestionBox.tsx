export default function QuestionBox() {
  return (
    <div className="mt-7">
      <h3 className="mb-3 text-[15px] font-bold">2. Add your question</h3>

      <div className="relative">
        <textarea
          defaultValue="Which workspace do you prefer for maximum productivity?"
          className="h-[78px] w-full resize-none rounded-lg border border-[#e4e8f4] bg-white p-4 text-[14px] font-medium outline-none"
        />

        <span className="absolute right-5 top-4 text-[#0061ff]">✦</span>
        <span className="absolute bottom-3 right-5 text-[12px] text-[#59629a]">
          52/200
        </span>
      </div>
    </div>
  );
}