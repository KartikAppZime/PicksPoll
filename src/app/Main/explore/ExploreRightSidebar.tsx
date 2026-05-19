import TopCategories from "./TopCategories";
import PeopleToFollow from "./PeopleToFollow";

export default function ExploreRightSidebar() {
  return (
    <aside className="hidden h-full w-[360px] shrink-0 overflow-y-auto border-l border-gray-200 bg-[#FAFAFA] p-6 xl:block">
      <TopCategories />
      <PeopleToFollow />
    </aside>
  );
}