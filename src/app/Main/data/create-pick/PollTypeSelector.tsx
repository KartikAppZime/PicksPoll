export default function PollTypeSelector() {
  return (
    <div className="mt-8">
      <h3 className="mb-3 text-[15px] font-bold">1. Choose poll type</h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex h-[76px] items-center gap-4 rounded-lg border border-[#e4e8f4] bg-white p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border">
            ▣
          </div>
          <div>
            <h4 className="text-[14px] font-bold">Text based poll</h4>
            <p className="mt-1 text-[12px] text-[#7179a5]">
              Simple text options
            </p>
          </div>
        </div>

        <div className="flex h-[76px] items-center gap-4 rounded-lg border-2 border-[#3578ff] bg-white p-4">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0061ff] text-xs text-white">
            ✓
          </div>
          <div>
            <h4 className="text-[14px] font-bold text-[#0061ff]">
              Image based poll
            </h4>
            <p className="mt-1 text-[12px] text-[#7179a5]">
              Poll with images upload or AI generated
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}