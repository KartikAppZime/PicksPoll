import FeedTabs from "./FeedTabs";
import Stories from "./Stories";
import PollCard from "./PollCard";
import ImagePollCard from "./ImagePollCard";
import RightSidebar from "./RightSidebar";

export default function HomePage() {
  return (
    <div className="flex h-full overflow-hidden">
      <main className="hide-scrollbar flex-1 overflow-y-auto bg-[#FAFAFA]">
        <div className="mx-auto flex w-full max-w-full flex-col gap-5 px-4 py-4 pb-20 sm:px-6 lg:px-8">
          <FeedTabs />
          <Stories />
          <PollCard />
          <ImagePollCard />
        </div>
      </main>
      <RightSidebar />
    </div>
  );
}