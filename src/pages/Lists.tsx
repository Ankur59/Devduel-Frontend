import QuestionCard from "../components/QuestionCard";
import ListDetailsCard, {
  type data,
} from "../components/ListsCard/ListDetailsCard";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { type questionsdata } from "../types/questionsInterface";
import { PuffLoader } from "react-spinners";
const Lists = () => {
  const [listData, setListData] = useState<data | null>(null);
  const [problems, setProblems] = useState<questionsdata[]>([]);
  const axiosPrivate = useAxiosPrivate();
  const { id } = useParams();
  console.log("this is problems", problems);
  useEffect(() => {
    const getListDetails = async () => {
      try {
        const response = await axiosPrivate.get("/lists/getListDetails", {
          params: {
            listId: id,
          },
        });
        if (response.data.statusCode === 200) {
          console.log(response.data.data.info);
          setListData(response.data.data.info);
          setProblems(response.data.data.info.problems);
          console.log(response.data.data.info.problems);
        }
      } catch (error) {
        if (error instanceof AxiosError) {
          console.log(error);
        }
      }
    };
    getListDetails();
  }, [id]);

  return (
    <div className="min-h-screen w-screen justify-center bg-background flex pt-30">
      <div className="min-w-[60%] max-w-fit h-full  flex">
        <div className="h-full max-w-fit  px-3 py-3">
          {listData ? (
            <ListDetailsCard data={listData} />
          ) : (
            <div>
              <PuffLoader />
            </div>
          )}
        </div>
        <div className="h-full w-full  px-3 py-3">
          {" "}
          {problems ? (
            <>
              <div className="w-[95%] max-h-max p-4  bg-card flex justify-between  rounded-2xl cursor-pointer">
                <div className="gap-2 px-2 flex">
                  <div>Id</div>
                  <div>Title</div>
                </div>
                <div className="gap-5 px-2 flex">
                  <div>Accuracy</div>
                  <div className={` font-semibold`}>Level</div>
                  <div className="cursor-pointer hover:bg-[gray] rounded-xl px-2">
                    Add
                  </div>
                </div>
              </div>
              {problems.map((item, idx) => (
                <QuestionCard
                  key={idx}
                  acRate={item.acRate}
                  difficulty={item.difficulty}
                  id={idx}
                  uniqueId={item._id}
                  number={item.questionId}
                  isSolved={item.isSolved}
                  title={item.titleSlug}
                />
              ))}
            </>
          ) : (
            <div>List Data Not Found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Lists;
