import LivePreview from "./LivePreview";
import PollTips from "./PollTips";
import PollVisibility from "./PollVisibility";

export default function CreatePickRightSidebar() {
  return (
    <aside className="space-y-5">
      <LivePreview />
      <PollTips />
      <PollVisibility />
    </aside>
  );
}