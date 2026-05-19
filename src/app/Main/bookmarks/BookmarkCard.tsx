import { FaBookmark, FaEllipsisH, FaUser } from "react-icons/fa";

type BookmarkItem = {
  type: string;
  title: string;
  author: string;
  time: string;
  avatar?: string;
  image?: string;
  gradient?: boolean;
  softCard?: boolean;
};

export default function BookmarkCard({ item }: { item: BookmarkItem }) {
  return (
    <article className="overflow-hidden rounded-xl border border-[#E8ECF7] bg-white shadow-[0_14px_34px_rgba(30,42,92,0.08)]">
      {item.gradient ? (
        <div className="relative flex h-[145px] items-center bg-gradient-to-br from-[#7557ff] to-[#3a21cf] p-5">
          <Tag type={item.type} brand />
          <FaEllipsisH className="absolute right-4 top-4 text-white" />
          <h4 className="mt-6 text-[20px] font-extrabold leading-7 text-white">
            {item.title}
          </h4>
        </div>
      ) : item.softCard ? (
        <div className="relative flex h-[145px] items-center bg-[#e6f4ec] p-5">
          <Tag type={item.type} />
          <h4 className="mt-6 text-[19px] font-extrabold leading-7">
            {item.title}
          </h4>
        </div>
      ) : (
        <div className="relative h-[158px]">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          <Tag type={item.type} />
          <FaEllipsisH className="absolute right-4 top-4 text-white" />
        </div>
      )}

      <div className="p-4">
        {!item.gradient && !item.softCard && (
          <h4 className="text-[15px] font-extrabold leading-6">
            {item.title}
          </h4>
        )}

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {item.avatar ? (
              <img
                src={item.avatar}
                alt={item.author}
                className="h-8 w-8 rounded-full"
              />
            ) : (
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[#005dff]/10 text-[#005dff]">
                <FaUser className="text-sm" />
              </div>
            )}

            <div>
              <p className="text-xs font-extrabold">{item.author}</p>
              <p className="text-xs font-semibold text-[#63709A]">
                {item.time}
              </p>
            </div>
          </div>

          <FaBookmark className="text-[#005dff]" />
        </div>
      </div>
    </article>
  );
}

function Tag({ type, brand }: { type: string; brand?: boolean }) {
  return (
    <span
      className={`absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-extrabold ${
        brand ? "text-[#005dff]" : "text-[#101735]"
      }`}
    >
      {type}
    </span>
  );
}