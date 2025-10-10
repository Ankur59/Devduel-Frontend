import type { submissionData } from "./Submissions";

interface submissionCardProps {
  data: submissionData[] | null;
}

const SubmissionsCard = ({ data }: submissionCardProps) => {
  console.log("object", data);
  if (data === null) {
    return <div>ddd</div>;
  }
  return (
    <>
      {data.map((item, idx) => (
        <div
          key={idx}
          className="w-full h-fit bg-[#222323] flex gap-3 items-center justify-evenly"
        >
          <div className="flex-[1_1] px-2 py-1">{idx + 1}</div>
          <div className="flex-[1_1_0] px-2 py-1 font-bold">
            {item.isPassed ? (
              <span className="text-green-600">Accepted</span>
            ) : (
              <span className="text-red-600">Wrong Answere</span>
            )}
            <div>{new Date(item.createdAt).toLocaleString()}</div>
          </div>
          <div className="flex-[1_1_0] px-2 py-1 ">{item.language}</div>
          <div className="flex-[1_1_0] px-2 py-1">{item.timeTaken}</div>
          <div className="flex-[1_1_0] px-2 py-1">{item.memoryUsed}</div>
        </div>
      ))}
    </>
  );
};

export default SubmissionsCard;
