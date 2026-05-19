import FormInput from "./FormInput";

export default function BasicInformationSection() {
  return (
    <section className="border-b border-[#E8ECF7] p-6">
      <h3 className="mb-5 font-extrabold">Basic Information</h3>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormInput label="Full Name" value="Arjun Mehra" />
        <FormInput label="Username" value="@arjunmehra" />
      </div>

      <FormInput
        label="Headline"
        value="Productivity nerd 🚀 | Building better habits"
      />

      <div className="mt-5">
        <label className="text-sm font-bold text-[#63709A]">Bio</label>

        <textarea
          defaultValue="I love polls, data & meaningful conversations."
          className="mt-2 h-20 w-full resize-none rounded-xl border border-[#E8ECF7] px-4 py-3 text-sm font-semibold outline-none"
        />

        <p className="text-right text-xs font-bold text-[#63709A]">49/160</p>
      </div>
    </section>
  );
}