import NavBar from "../components/NavBar";
import QuestionCard from "../components/QuestionCard";
import { HashLoader } from "react-spinners";
import useFetchQuestions from "../hooks/useFetchQuestions";
import { useEffect } from "react";

const Dashboard = () => {
  const { handleGetQuestions, loading, error, data } = useFetchQuestions();
  console.log("this is data", data);
  useEffect(() => {
    handleGetQuestions();
  }, []);
  return (
    <div className="h-screen w-screen flex flex-col">
      <NavBar />
      <div className="flex-1 w-full flex items-center justify-center  flex-col">
        <div className="h-[50%] w-[20%] bg-red"></div>
        <div className="w-[60%] flex flex-col items-center overflow-y-scroll ">
          {loading ? (
            <HashLoader color="white" />
          ) : error ? (
            <p>{error}</p>
          ) : data ? (
            data.map((item, idx) => (
              <QuestionCard
                acRate={item.acRate}
                difficulty={item.difficulty}
                id={idx}
                number={item.questionId}
                title={item.titleSlug}
              />
            ))
          ) : (
            <HashLoader />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
