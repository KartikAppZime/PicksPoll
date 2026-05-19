import { FaCheck, FaEllipsisH } from "react-icons/fa";

export default function ImagePollCard() {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6">
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/150?img=20"
            alt="Ayesha Nadeem"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <div className="font-bold text-[15px] text-gray-900">
              Ayesha Nadeem
            </div>
            <div className="text-xs text-gray-500">@ayesha.n • 3h ago</div>
          </div>
        </div>

        <button className="rounded-full p-2 text-gray-400 hover:bg-gray-100">
          <FaEllipsisH />
        </button>
      </div>

      <h3 className="mb-1 text-lg font-bold leading-snug text-gray-900">
        Which is the better way to start your morning?
      </h3>

      <p className="mb-4 text-[14px] text-gray-600">
        🔥 Let's settle this once and for all.
      </p>

      <div className="mb-4 grid grid-cols-2 gap-3 sm:gap-4">
        <ImageOption
          selected
          src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80"
          alt="Coffee"
        />
        <ImageOption
          src="https://images.pexels.com/photos/35843997/pexels-photo-35843997.jpeg"
          alt="Water"
        />
      </div>
    </article>
  );
}

function ImageOption({
  src,
  alt,
  selected,
}: {
  src: string;
  alt: string;
  selected?: boolean;
}) {
  return (
    <div
      className={`group relative cursor-pointer overflow-hidden rounded-xl ${
        selected
          ? "border-2 border-[#0060FF]"
          : "border border-gray-200 hover:border-gray-300"
      }`}
    >
      {selected && (
        <div className="absolute left-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#0060FF] text-white shadow-sm">
          <FaCheck className="text-[10px]" />
        </div>
      )}

      <div className="h-32 w-full overflow-hidden sm:h-40">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
    </div>
  );
}