import { CiViewList } from "react-icons/ci";
import { FaPlay } from "react-icons/fa";
interface problems {
  _id: string;
  questionId: string;
  title: string;
  titleSlug: string;
  difficulty: "Easy" | "Medium" | "Hard";
  acRate: number;
  tags: string[];
  __v: number;
}
interface data {
  title: string;
  description: string;
  problems: problems[];
}
interface listCardProps {
  data: data;
}
const ListDetailsCard = ({ data }: listCardProps) => {
  return (
    <div className="bg-[#262626] px-5 py-5 w-fit  rounded-xl flex flex-col gap-4 ">
      <div className="pr-20">
        <div className="px-2 py-2 max-w-fit      bg-white rounded-xl">
          <CiViewList color="#3d7b55" size={55} />
        </div>
      </div>
      <div className="font-bold tracking-wide whitespace-nowrap text-xl">
        {data.title}
      </div>

      <div className="flex w-fit  gap-2">
        <div className=" whitespace-nowrap ">Ankur Kumar</div>
        <div className="whitespace-nowrap ">
          {data.problems?.length || 0} questions
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="bg-white max-w-fit text-black px-3 py-2 rounded-2xl flex gap-2 items-center cursor-pointer">
          <div>
            <FaPlay />
          </div>
          <div className="text-black text-xl font-mono">Practice</div>
        </div>
      </div>
      <div className="whitespace-nowrap truncate overflow-hidden max-w-[400px]">
        {data.description}
      </div>
    </div>
  );
};

export type { data };
export default ListDetailsCard;
