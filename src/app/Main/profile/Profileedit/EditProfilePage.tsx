import EditProfileForm from "./EditProfileForm";
import ProfilePreview from "./ProfilePreview";

export default function EditProfilePage() {
  return (
    <main className="h-full overflow-y-auto bg-[#FBFCFF] p-6 text-[#101735]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 xl:grid-cols-[1fr_470px]">
        <EditProfileForm />
        <ProfilePreview />
      </div>
    </main>
  );
}