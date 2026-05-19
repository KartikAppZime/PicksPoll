"use client";

import { useState } from "react";

import ProfileHero from "./components/ProfileHero";
import ProfileTabs from "./components/ProfileTabs";
import ProfileRightSidebar from "./components/ProfileRightSidebar";

import OverviewTab from "./tabs/OverviewTab";
import PicksTab from "./tabs/PicksTab";
import PollsVotedTab from "./tabs/PollsVoted";
import CommentsTab from "./tabs/Comments";
import SavedTab from "./tabs/SavedTab";
import ActivityTab from "./tabs/ActivityTab";

export type ProfileTab =
  | "overview"
  | "picks"
  | "voted"
  | "comments"
  | "saved"
  | "activity";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");

  return (
    <main className="h-full overflow-y-auto bg-[#F8FAFF] p-5 text-[#11183f]">
      <div className="mx-auto max-w-[1450px]">
        <ProfileHero />

        <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
          <section>
            {activeTab === "overview" && <OverviewTab />}
            {activeTab === "picks" && <PicksTab />}
            {activeTab === "voted" && <PollsVotedTab />}
            {activeTab === "comments" && <CommentsTab />}
            {activeTab === "saved" && <SavedTab />}
            {activeTab === "activity" && <ActivityTab />}
          </section>

          <ProfileRightSidebar />
        </div>
      </div>
    </main>
  );
}