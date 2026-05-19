import ChatItem from "./ChatItem";
import { chats } from "./messagesData";

type Props = {
  selectedChat: any;
  setSelectedChat: (chat: any) => void;
};

export default function ChatList({
  selectedChat,
  setSelectedChat,
}: Props) {
  return (
    <section className="flex w-[385px] flex-col border-r border-[#edf0f7] bg-white">
      <div className="px-7 pt-7">
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-extrabold text-[#101750]">
            Messages
          </h2>

          <div className="flex gap-5 text-xl text-[#5f6a98]">
            <span>✎</span>
            <span>⚙</span>
          </div>
        </div>

        <div className="mt-5 flex h-[42px] items-center gap-3 rounded-xl border border-[#edf0f7] bg-[#f7f8fe] px-4">
          <span className="text-lg text-[#8089b2]">⌕</span>

          <input
            placeholder="Search messages..."
            className="w-full bg-transparent text-[14px] outline-none"
          />
        </div>

        <div className="mt-6 flex gap-4">
          <button className="h-9 rounded-full bg-[#eef4ff] px-5 text-[13px] font-bold text-[#0061ff]">
            All
          </button>

          <button className="flex h-9 items-center gap-2 rounded-full px-5 text-[13px] font-semibold text-[#69729f]">
            Unread

            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0061ff] text-[10px] text-white">
              2
            </span>
          </button>

          <button className="h-9 rounded-full px-5 text-[13px] font-semibold text-[#69729f]">
            Groups
          </button>
        </div>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
        {chats.map((chat) => (
          <ChatItem
            key={chat.id}
            chat={chat}
            active={selectedChat.id === chat.id}
            onClick={() => setSelectedChat(chat)}
          />
        ))}
      </div>
    </section>
  );
}