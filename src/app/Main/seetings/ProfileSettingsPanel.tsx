import SettingsTabs from "./SettingsTabs";
import AccountInfo from "./AccountInfo";
import AccountManagement from "./AccountManagement";

export default function ProfileSettingsPanel() {
  return (
    <section className="overflow-hidden rounded-[18px] border border-[#E8ECF7] bg-white p-5 shadow-[0_18px_45px_rgba(30,42,92,0.06)] sm:p-6 lg:p-8">
      <div className="mb-7">
        <h2 className="text-[30px] font-extrabold leading-none tracking-[-0.02em]">
          Settings
        </h2>
        <p className="mt-3 text-[15px] font-medium text-[#63709A]">
          Manage your account, preferences and privacy settings.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[190px_minmax(0,1fr)] xl:gap-6">
        <SettingsTabs />

        <div className="min-w-0 space-y-7">
          <AccountInfo />
          <AccountManagement />
        </div>
      </div>
    </section>
  );
}