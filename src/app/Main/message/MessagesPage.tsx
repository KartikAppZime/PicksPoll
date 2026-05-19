"use client";

import { useState } from "react";

import ChatList from "./ChatList";
import ChatPanel from "./ChatPanel";

import { chats } from "./messagesData";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(chats[0]);

  return (
    <div className="flex h-full overflow-hidden bg-[#fbfcff]">
      <ChatList
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
      />

      <ChatPanel selectedChat={selectedChat} />
    </div>
  );
}