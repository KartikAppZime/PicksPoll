import ProfileSettingsPanel from "./ProfileSettingsPanel";
import ProfileRightSidebar from "./ProfileRightSidebar";

export default function ProfilePage() {
  return (
    <main className="min-h-full bg-[#fbfcff] p-4 text-[#101735] sm:p-6 lg:p-8 xl:p-10">
      <div className="mx-auto grid max-w-[1536px] grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_350px] xl:gap-6">
        <ProfileSettingsPanel />
        <ProfileRightSidebar />
      </div>
    </main>
  );
}