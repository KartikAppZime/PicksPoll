export type ChatId = "sarah" | "arjun" | "priya";

export const chats: {
  id: ChatId;
  name: string;
  avatar: string;
  time: string;
  status: string;
  message: string;
  unread?: boolean;
}[] = [
  {
    id: "sarah",
    name: "Sarah Chen",
    avatar: "https://i.pravatar.cc/80?img=32",
    time: "2m",
    status: "Online",
    message: "That makes sense! I'll go with option 2 👍",
    unread: true,
  },
  {
    id: "arjun",
    name: "Arjun Mehra",
    avatar: "https://i.pravatar.cc/80?img=12",
    time: "15m",
    status: "Last seen 15m ago",
    message: "What do you think about this poll?",
  },
  {
    id: "priya",
    name: "Priya Sharma",
    avatar: "https://i.pravatar.cc/80?img=25",
    time: "1h",
    status: "Offline",
    message: "Thanks for sharing!",
  },
];

export const messages = {
  sarah: [
    { sender: "them", text: "Hey Arjun! 👋", time: "10:30 AM" },
    {
      sender: "me",
      text: "I like the minimal and clean workspace. It helps me stay focused.",
      time: "10:32 AM ✓✓",
    },
  ],
  arjun: [
    {
      sender: "them",
      text: "What do you think about this poll?",
      time: "10:12 AM",
    },
  ],
  priya: [
    { sender: "them", text: "Thanks for sharing!", time: "11:00 AM" },
  ],
};