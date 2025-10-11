import Cards from "./Cards";
import type { submissionData } from "./Submissions";
import TopNav from "./TopNav";

interface submissionCardProps {
  data: submissionData[] | null;
}

const SubmissionsCard = ({ data }: submissionCardProps) => {
  console.log("object", data);
  if (data === null) {
    return (
      <div className="h-full w-full bg-[#222323] items-center justify-center flex">
        No Submssion found
      </div>
    );
  }
  return (
    <>
      <TopNav />

      {data.map((item, idx) => (
        <Cards
          createdAt={item.createdAt}
          id={idx + 1}
          isPassed={item.isPassed}
          language={item.language}
          memoryUsed={item.memoryUsed}
          timeTaken={item.timeTaken}
        />
      ))}
    </>
  );
};

export default SubmissionsCard;
