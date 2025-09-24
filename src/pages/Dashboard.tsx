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
    <div className="flex flex-col min-h-screen w-screen bg-[#1A1A1A] text-white">
      {/* The red div now has a fixed height and is part of the layout */}
      <div className="h-[200px] w-full bg-red-600 flex items-center justify-center">
        {/* Your content will go here */}
        <h1 className="text-3xl font-bold">This is the Red Div</h1>
      </div>

      {/* This is the main content area that will scroll independently */}
      <div className="flex-1 w-full flex items-center justify-center flex-col overflow-y-auto">
        <div className="w-[60%] flex flex-col items-center min-h-fit">
          {loading ? (
            <HashLoader color="white" />
          ) : error ? (
            <p className="text-red-400">{error}</p>
          ) : data ? (
            data.map((item, idx) => (
              <QuestionCard
                key={idx}
                acRate={item.acRate}
                difficulty={item.difficulty}
                id={idx}
                number={item.questionId}
                title={item.titleSlug}
              />
            ))
          ) : (
            <p>No data available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
