type Props = {
  label: string;
  value: string;
};

export default function FormInput({ label, value }: Props) {
  return (
    <div className="mt-5">
      <label className="text-sm font-bold text-[#63709A]">{label}</label>

      <input
        defaultValue={value}
        className="mt-2 h-11 w-full rounded-xl border border-[#E8ECF7] px-4 text-sm font-semibold outline-none"
      />
    </div>
  );
}