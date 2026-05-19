import { messages } from "./messagesData";

type Props = {
  selectedChat: any;
};

export default function ChatMessages({
  selectedChat,
}: Props) {
  const chatMessages =
    messages[selectedChat.id as keyof typeof messages];

  return (
    <div className="flex-1 overflow-y-auto px-7 py-6">
      <div className="mb-6 text-center text-[13px] font-semibold text-[#8d96b9]">
        Today
      </div>

      <div className="space-y-5">
        {chatMessages.map((message, index) => (
          <div
            key={index}
            className={`flex ${
              message.sender === "me"
                ? "justify-end"
                : "items-start gap-3"
            }`}
          >
            {message.sender === "them" && (
              <img
                src={selectedChat.avatar}
                className="h-10 w-10 rounded-full"
                alt=""
              />
            )}

            <div>
              <div
                className={`max-w-[390px] rounded-3xl px-6 py-4 text-[15px] ${
                  message.sender === "me"
                    ? "rounded-br-md bg-gradient-to-r from-[#4b8dff] to-[#0061ff] text-white"
                    : "rounded-tl-md bg-[#f5f6fc] font-medium text-[#232d5f]"
                }`}
              >
                {message.text}
              </div>

              <div
                className={`mt-2 text-[13px] ${
                  message.sender === "me"
                    ? "text-right text-blue-300"
                    : "text-[#8d96b9]"
                }`}
              >
                {message.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}