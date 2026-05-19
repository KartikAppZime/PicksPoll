const people = [
  {
    name: "Arjun Mehra",
    handle: "@arjunmehra",
    followers: "12.3K followers",
    img: "11",
  },
  {
    name: "Sarah Chen",
    handle: "@sarah.chen",
    followers: "15.2K followers",
    img: "5",
  },
  {
    name: "Priya Sharma",
    handle: "@priyasharma",
    followers: "8.7K followers",
    img: "9",
  },
];

export default function PeopleToFollow() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-[18px] font-bold text-gray-950">
          People to follow
        </h3>
        <a href="#" className="text-[13px] font-bold text-[#0060FF]">
          View all
        </a>
      </div>

      <div className="space-y-5">
        {people.map((person) => (
          <div key={person.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={`https://i.pravatar.cc/150?img=${person.img}`}
                alt={person.name}
                className="h-12 w-12 rounded-full object-cover"
              />

              <div>
                <h4 className="text-[14px] font-bold text-gray-950">
                  {person.name}
                </h4>
                <p className="text-[12px] font-medium text-gray-500">
                  {person.handle}
                </p>
                <p className="text-[12px] font-medium text-gray-500">
                  {person.followers}
                </p>
              </div>
            </div>

            <button className="rounded-md border border-[#0060FF] px-4 py-1.5 text-[13px] font-bold text-[#0060FF]">
              Follow
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-gray-100 pt-4">
        <a href="#" className="text-[13px] font-bold text-[#0060FF]">
          Discover more people
        </a>
      </div>
    </section>
  );
}