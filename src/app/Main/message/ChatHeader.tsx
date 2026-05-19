type Props = {
  selectedChat: any;
};

export default function ChatHeader({
  selectedChat,
}: Props) {
  return (
    <div className="flex h-[82px] items-center justify-between border-b border-[#edf0f7] px-7">
      <div className="flex items-center gap-4">
        <img
          src={selectedChat.avatar}
          className="h-12 w-12 rounded-full"
          alt={selectedChat.name}
        />

        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[18px] font-bold text-[#111952]">
              {selectedChat.name}
            </h3>

            <div className="h-2 w-2 rounded-full bg-[#2cd36f]" />
          </div>

          <p className="mt-1 text-[14px] text-[#7480a8]">
            {selectedChat.status}
          </p>
        </div>
      </div>
    </div>
  );
}