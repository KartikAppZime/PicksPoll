import CreatePickHeader from "./CreatePickHeader";
import PollTypeSelector from "./PollTypeSelector";
import QuestionBox from "./QuestionBox";
import PollOptions from "./PollyOptions";
import PollSettings from "./PollSettings";
import CreatePickActions from "./CreatePickActions";
import CreatePickRightSidebar from "./CreatePickRightSidebar";

export default function CreatePickPage() {
  return (
    <div className="h-full overflow-y-auto bg-[#fbfcff] px-10 py-6 text-[#10164f]">
      <div className="grid grid-cols-[1fr_400px] gap-10">
        <section className="max-w-[730px]">
          <CreatePickHeader />
          <PollTypeSelector />
          <QuestionBox />
          <PollOptions />
          <PollSettings />
          <CreatePickActions />
        </section>

        <CreatePickRightSidebar />
      </div>
    </div>
  );
}