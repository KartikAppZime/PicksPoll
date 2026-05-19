import { FaEllipsisH, FaHeart } from "react-icons/fa";

type Comment = {
  text: string;
  time: string;
  likes: number;
  topic: string;
  question: string;
  image: string;
};

export default function CommentCard({ comment }: { comment: Comment }) {
  return (
    <div className="flex items-start justify-between border-b border-[#E8ECF7] pb-7 last:border-b-0">
      <div className="flex gap-4">
        <img
          src="https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=80&q=80"
          className="h-11 w-11 rounded-full object-cover"
          alt="Arjun Mehra"
        />

        <div>
          <div className="flex items-center gap-3">
            <h4 className="font-black">Arjun Mehra</h4>

            <span className="text-xs font-semibold text-[#69729a]">
              {comment.time}
            </span>
          </div>

          <p className="mt-2 max-w-[560px] text-[15px] font-medium leading-6 text-[#39416e]">
            {comment.text}
          </p>

          <div className="mt-4 flex items-center gap-6">
            <button className="text-sm font-bold text-[#0d64ff]">
              Reply
            </button>

            <button className="flex items-center gap-2 text-sm font-bold text-[#69729a]">
              <FaHeart />
              {comment.likes}
            </button>

            <button className="text-[#69729a]">
              <FaEllipsisH />
            </button>
          </div>
        </div>
      </div>

      <div className="ml-6 hidden w-[350px] rounded-2xl bg-[#F8FAFF] p-4 lg:block">
        <div className="flex justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#0d64ff]">
              {comment.topic}
            </p>

            <h5 className="mt-3 text-[15px] font-black leading-6">
              {comment.question}
            </h5>
          </div>

          <img
            src={comment.image}
            className="h-[92px] w-[120px] rounded-xl object-cover"
            alt={comment.topic}
          />
        </div>
      </div>
    </div>
  );
}