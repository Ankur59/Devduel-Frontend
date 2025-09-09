import React from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

interface QuestionCardProps {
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
}: QuestionCardProps) => {
  const { auth } = useAuth()!;
  // Conditionally format the difficulty string
  const displayDifficulty = difficulty === "Medium" ? "Med." : difficulty;
  const accuracy = acRate.toFixed(1);
  console.log("this is auth", auth);
  // Determine the text color based on difficulty
  const difficultyColor =
    difficulty === "Hard"
      ? "text-red-500"
      : difficulty === "Easy"
      ? "text-green-500"
      : difficulty === "Medium"
      ? "text-yellow-400"
      : "text-white";
  const navigate = useNavigate();
  return (
    <div
      className={`w-[95%] max-h-max p-4 rounded-lg ${
        id % 2 === 0 ? "bg-[#1A1A1A]" : "bg-[#272727]"
      } flex justify-between`}
      onClick={() => navigate(`/problem/${title}`)}
    >
      <div className="gap-2 px-2 flex">
        <div>{number}.</div>
        <div>{title}</div>
      </div>
      <div className="gap-5 px-2 flex">
        <div>{accuracy}%</div>
        <div className={`${difficultyColor} font-semibold`}>
          {displayDifficulty}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
