import BookmarkCard from "./BookmarkCard";

const today = [
  {
    type: "Poll",
    title: "Which workspace do you prefer for maximum productivity?",
    author: "Arjun Mehra",
    time: "2h ago",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=900&auto=format&fit=crop",
  },
  {
    type: "Poll",
    title: "Remote work: freedom or isolation?",
    author: "Priya Sharma",
    time: "5h ago",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=900&auto=format&fit=crop",
  },
  {
    type: "Poll",
    title: "Do you think AI will replace human jobs in the next 10 years?",
    author: "Mike Johnson",
    time: "1d ago",
    avatar: "https://randomuser.me/api/portraits/men/22.jpg",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=900&auto=format&fit=crop",
  },
];

const yesterday = [
  {
    type: "Topic",
    title: "Best destinations for a peaceful weekend getaway?",
    author: "Sarah Chen",
    time: "1d ago",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=900&auto=format&fit=crop",
  },
  {
    type: "Topic",
    title: "Top 5 design trends that will dominate in 2025",
    author: "Design Community",
    time: "1d ago",
    gradient: true,
  },
  {
    type: "Poll",
    title: "What’s your biggest productivity killer?",
    author: "Rohit Sharma",
    time: "2d ago",
    avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    softCard: true,
  },
];

export default function BookmarkGrid() {
  return (
    <>
      <h3 className="mb-5 mt-5 text-[15px] font-extrabold">Today</h3>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {today.map((item) => (
          <BookmarkCard key={item.title} item={item} />
        ))}
      </div>

      <h3 className="mb-5 mt-8 text-[15px] font-extrabold">Yesterday</h3>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {yesterday.map((item) => (
          <BookmarkCard key={item.title} item={item} />
        ))}
      </div>

      <div className="mt-7 flex justify-center">
        <button className="h-11 w-full max-w-[330px] rounded-full border border-[#E8ECF7] bg-white font-extrabold text-[#005dff] shadow-sm">
          ⌄ &nbsp; Load more
        </button>
      </div>
    </>
  );
}