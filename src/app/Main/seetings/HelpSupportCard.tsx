import {
  FaArrowUp,
  FaHeadset,
  FaQuestionCircle,
} from "react-icons/fa";

const links = [
  {
    icon: FaQuestionCircle,
    title: "Help Center",
    desc: "Find answers to common questions",
    bg: "bg-[#EEF2FF]",
    color: "text-[#4F6BFF]",
  },
  {
    icon: FaHeadset,
    title: "Contact Support",
    desc: "We're here to help",
    bg: "bg-[#F3F7FF]",
    color: "text-[#6C4DFF]",
  },
];

export default function HelpSupportCard() {
  return (
    <section className="rounded-[18px] border border-[#E8ECF7] bg-white p-5 shadow-[0_18px_45px_rgba(30,42,92,0.06)] sm:p-6">
      <h3 className="mb-5 text-lg font-extrabold text-[#101735]">
        Help & Support
      </h3>

      <div className="space-y-5">
        {links.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl ${item.bg}`}
                >
                  <Icon className={`text-[18px] ${item.color}`} />
                </div>
``
                <div>
                  <h4 className="text-[14px] font-bold text-[#4F6BFF]">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-[13px] text-[#69729F]">
                    {item.desc}
                  </p>
                </div>
              </div>

              <button className="grid h-9 w-9 place-items-center rounded-full border border-[#E8ECF7] text-[#6C4DFF] transition hover:bg-[#F7F8FF]">
                <FaArrowUp className="rotate-45 text-[12px]" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}