import EditProfileHeader from "./EditProfileHeader";
import ProfilePhotoSection from "./ProfilePhotoSection";
import BannerImageSection from "./BannnerImageSection";
import BasicInformationSection from "./BasicImageSection";
import ContactLocationSection from "./ContactLocationSection";
import FormActions from "./FormAction";

export default function EditProfileForm() {
  return (
    <section className="rounded-2xl border border-[#E8ECF7] bg-white p-8 shadow-sm">
      <EditProfileHeader />

      <div className="mt-8 overflow-hidden rounded-2xl border border-[#E8ECF7]">
        <ProfilePhotoSection />
        <BannerImageSection />
        <BasicInformationSection />
        <ContactLocationSection />
      </div>

      <FormActions />
    </section>
  );
}