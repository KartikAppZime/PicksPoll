import ExploreTabs from "./ExploreTabs";
import FeaturedPicks from "./FeaturedPicks";
import TrendingNow from "./TrendingNow";
import PopularCategories from "./PopularCategories";
import ExploreRightSidebar from "./ExploreRightSidebar";

export default function ExplorePage() {
  return (
    <div className="flex h-full overflow-hidden bg-[#FAFAFA]">
      <main className="hide-scrollbar flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[950px] px-8 py-8">
          <div className="mb-6">
            <h1 className="text-[28px] font-bold text-gray-950">Explore</h1>
            <p className="mt-1 text-[14px] font-medium text-gray-500">
              Discover trending picks, explore categories and see what people are
              talking about.
            </p>
          </div>

          <ExploreTabs />
          <FeaturedPicks />
          <TrendingNow />
          <PopularCategories />
        </div>
      </main>

      <ExploreRightSidebar />
    </div>
  );
}