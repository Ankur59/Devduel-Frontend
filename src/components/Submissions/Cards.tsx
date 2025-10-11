interface CardsProps {
  id: number;
  isPassed: boolean;
  createdAt: string;
  language: string;
  timeTaken: string;
  memoryUsed: string;
}
const Cards = ({
  id,
  isPassed,
  createdAt,
  language,
  timeTaken,
  memoryUsed,
}: CardsProps) => {
  return (
    <div
      key={id}
      className="w-full h-fit bg-[#222323] flex gap-3 items-center justify-evenly"
    >
      <div className="flex-[1_1] px-2 py-1">{id}</div>
      <div className="flex-[1_1_0] px-2 py-1 font-bold">
        {isPassed ? (
          <span className="text-green-600">Accepted</span>
        ) : (
          <span className="text-red-600">Wrong Answere</span>
        )}
        <div>
          {new Date(createdAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          })}
        </div>
      </div>
      <div className="flex-[1_1_0] px-2 py-1 ">{language}</div>
      <div className="flex-[1_1_0] px-2 py-1">{timeTaken!=="N/A"?`${timeTaken } s`:timeTaken}</div>
      <div className="flex-[1_1_0] px-2 py-1">
        {memoryUsed != "N/A" ? `${memoryUsed} Mb` : memoryUsed}
      </div>
    </div>
  );
};

export default Cards;
