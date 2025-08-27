import React from "react";
interface questioncardProps {
  number: string;
  title: string;
  acRate: number;
  difficulty: string;
  id: number;
}
const QuestionCard = ({
  id,
  number,
  title,
  acRate,
  difficulty,
}: questioncardProps) => {
  return (
    <div
      className={`w-[95%] max-h-max p-4 rounded-lg ${
        id % 2 === 0 ? "bg-[#1A1A1A]" : "bg-[#272727]"
      } flex justify-between`}
    >
      <div className="gap-2 px-2 flex">
        <div>{number}.</div>
        <div>{title}</div>
      </div>
      <div className="gap-5 px-2 flex">
        <div>{acRate}%</div>
        <div
          className={`${
            difficulty === "Hard"
              ? "text-red-500"
              : difficulty === "Easy"
              ? "text-green-500"
              : difficulty === "Medium"
              ? "text-yellow-400"
              : "text-white"
          } font-semibold`}
        >
          {difficulty}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
