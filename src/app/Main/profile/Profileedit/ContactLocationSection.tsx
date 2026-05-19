import FormInput from "./FormInput";

export default function ContactLocationSection() {
  return (
    <section className="p-6">
      <h3 className="mb-5 font-extrabold">Contact & Location</h3>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <FormInput label="Email" value="arjun.mehra@example.com" />
        <FormInput label="Phone" value="+91 98765 43210" />
        <FormInput label="Location" value="Bangalore, India" />
      </div>
    </section>
  );
}