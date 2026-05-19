import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

type Props = {
  selectedChat: any;
};

export default function ChatPanel({
  selectedChat,
}: Props) {
  return (
    <section className="flex flex-1 flex-col bg-white">
      <ChatHeader selectedChat={selectedChat} />

      <ChatMessages selectedChat={selectedChat} />

      <ChatInput />
    </section>
  );
}