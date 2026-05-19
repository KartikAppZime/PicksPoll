import StatsCard from "./StatsCard";
import PreferencesCard from "./PreferencesCard";
import HelpSupportCard from "./HelpSupportCard";

export default function ProfileRightSidebar() {
  return (
    <aside className="space-y-5 self-start xl:sticky xl:top-6">
      <StatsCard />
      <PreferencesCard />
      <HelpSupportCard />
    </aside>
  );
}