import BookmarksHeader from "./BookmarksHeader";
import BookmarkFilters from "./BookmarkFilters";
import BookmarkGrid from "./BookmarkGrid";
import CollectionsSidebar from "./CollectionsSidebar";

export default function BookmarksPage() {
  return (
    <main className="h-full overflow-y-auto bg-[#fbfcff] p-4 text-[#101735] sm:p-6 lg:p-7 xl:p-8">
      <section className="mx-auto max-w-[1280px] overflow-visible rounded-[18px] border border-[#E8ECF7] bg-white shadow-[0_18px_45px_rgba(30,42,92,0.06)]">
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_285px]">
          <div className="p-5 sm:p-7 lg:p-8 xl:pr-7">
            <BookmarksHeader />
            <BookmarkFilters />
            <BookmarkGrid />
          </div>

          <CollectionsSidebar />
        </div>
      </section>
    </main>
  );
}