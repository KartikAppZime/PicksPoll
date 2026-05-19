import { comments } from "../profileDate";

import CommentCard from "../cards/CommentCard";

export default function CommentsTab() {
  return (
    <section className="rounded-2xl border border-[#E8ECF7] bg-white p-6 shadow-[0_10px_30px_rgba(36,60,130,0.06)]">
      <div className="mb-7 flex items-center justify-between">
        <h3 className="text-lg font-black">All Comments</h3>

        <button className="rounded-xl border border-[#E8ECF7] px-5 py-2 text-sm font-bold">
          All Topics⌄
        </button>
      </div>

      <div className="space-y-7">
        {comments.map((comment) => (
          <CommentCard key={comment.text} comment={comment} />
        ))}
      </div>
    </section>
  );
}