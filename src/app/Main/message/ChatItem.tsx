type Props = {
  chat: any;
  active?: boolean;
  onClick: () => void;
};

export default function ChatItem({
  chat,
  active,
  onClick,
}: Props) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer rounded-2xl p-4 transition ${
        active ? "bg-[#f5f7ff]" : "hover:bg-[#f8f9ff]"
      }`}
    >
      <div className="flex items-start gap-4">
        <img
          src={chat.avatar}
          className="h-12 w-12 rounded-full"
          alt={chat.name}
        />

        <div className="min-w-0 flex-1">
          <div className="flex justify-between">
            <h4 className="text-[15px] font-bold text-[#111952]">
              {chat.name}
            </h4>

            <span className="text-[12px] text-[#7d86ad]">
              {chat.time}
            </span>
          </div>

          <p className="mt-1 truncate text-[14px] text-[#5c6695]">
            {chat.message}
          </p>
        </div>
      </div>
    </div>
  );
}