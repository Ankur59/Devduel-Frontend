import { useNavigate } from "react-router-dom";
import { MdFormatListBulletedAdd } from "react-icons/md";
import { FaRegCircle } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
interface QuestionCardProps {
  number: string;
  title: string;
  acRate: number;
  difficulty: string;
  id: number;
  uniqueId: string;
  handleAddToList?: (uniqueId: string) => void;
  isSolved?: boolean;
}

const QuestionCard = ({
  id,
  number,
  title,
  acRate,
  difficulty,
  uniqueId,
  isSolved,
  handleAddToList,
}: QuestionCardProps) => {
  // Conditionally format the difficulty string
  const displayDifficulty = difficulty === "Medium" ? "Med." : difficulty;
  const accuracy = acRate.toFixed(1);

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
      className={`w-[95%] overflow-x-hidden max-h-max p-4 rounded-lg ${
        id % 2 === 0 ? "bg-background" : "bg-card"
      } flex justify-between border border-[var(--border-dark)] `}
    >
      <div className="gap-2 w-[70%] px-2 flex items-center">
        <div className="">
          {isSolved ? (
            <FaRegCheckCircle color="#22c55e" />
          ) : (
            <FaRegCircle color="var(--foreground)" />
          )}
        </div>
        <div className="text-foreground">{number}.</div>
        <div
          className="max-w-[30px]  xs:max-w-[50%]  xs:w-[50%] lg:max-w-fit cursor-pointer text-foreground line-clamp-1"
          onClick={() => navigate(`/problem/${title}`)}
        >
          {title}
        </div>
      </div>
      <div className="gap-5 px-2 flex">
        <div className="text-foreground">{accuracy}%</div>
        <div className={`${difficultyColor} font-semibold`}>
          {displayDifficulty}
        </div>

        {handleAddToList && (
          <button
            className="cursor-pointer  rounded-xl px-2 "
            onClick={() => handleAddToList(uniqueId)}
          >
            <MdFormatListBulletedAdd color="#6ccb52" />
          </button>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
