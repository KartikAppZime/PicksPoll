import { user } from "../profileDate";

type Activity = {
  text: string;
  time: string;
};

export default function ActivityItem({ item }: { item: Activity }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <img
        className="h-8 w-8 rounded-full object-cover"
        src={user.avatar}
        alt={user.name}
      />

      <span>
        <b className="text-[#0d64ff]">Arjun</b> {item.text}
      </span>

      <span className="text-[#69729a]">{item.time}</span>

      <span className="ml-auto text-xl">...</span>
    </div>
  );
}