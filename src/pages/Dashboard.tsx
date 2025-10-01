import QuestionCard from "../components/QuestionCard";
import { HashLoader, PropagateLoader } from "react-spinners";
import useFetchQuestions from "../hooks/useFetchQuestions";
import { useEffect, useState } from "react";
import FilterButton from "../components/Buttons/FilterButton";
import { FaBoxArchive } from "react-icons/fa6";
import { TbSortAscendingShapes } from "react-icons/tb";
import { GrStorage } from "react-icons/gr";
import { useInView } from "react-intersection-observer";
import useAxiosPrivate from "../hooks/useAxiosPrivate";

const Dashboard = () => {
  const {
    handleGetQuestions,
    loading,
    error,
    data,
    nextIndex,
    setNextIndex,
    setData,
  } = useFetchQuestions();
  const axiosPrivate = useAxiosPrivate();

  const [filter, setFilter] = useState<string>("All Topics");
  const [requested, setRequested] = useState(false);
  useEffect(() => {
    handleGetQuestions(filter);
  }, [filter]);
  const { ref, inView } = useInView({
    /* Optional options */
    threshold: 0,
  });

  const handleMoreLoading = (Topic: string) => {
    try {
      setRequested(true);
      setTimeout(async () => {
        const response = await axiosPrivate.get("/questions/getallquestion", {
          params: {
            lastId: nextIndex,
            ...(Topic !== "All Topics" ? { filter: filter } : {}),
          },
        });
        setData((prev) => [...prev, ...response.data.data.questions]);
        setNextIndex(response.data.data.nextId);
      }, 1000);
    } catch (error) {
      console.log("ee", error);
    } finally {
      setRequested(false);
    }
  };
  useEffect(() => {});
  useEffect(() => {
    if (inView === true && requested === false) {
      handleMoreLoading(filter);
    }
  }, [inView]); //for testing

  const filterData = [
    {
      name: "All Topics",
      logo: <FaBoxArchive />,
      // A versatile, classic blue
      logocolor: "#007bff",
    },
    {
      name: "Algorithm",
      logo: <TbSortAscendingShapes />,
      // A vibrant, energetic green
      logocolor: "#28a745",
    },
    {
      name: "Database",
      logo: <GrStorage />,
      // A deep, trustworthy purple/indigo
      logocolor: "#6f42c1",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen w-screen bg-[#1A1A1A] pt-30 overflow-x-visible text-white">
      {/* The red div now has a fixed height and is part of the layout */}
      <div className="h-[2000px] w-full bg-red-600 flex items-center justify-center">
        {/* Your content will go here */}
        <h1 className="text-3xl font-bold">This is the Red Div</h1>
      </div>

      {/* This is the main content area that will scroll independently */}
      <div className="flex-1 w-full flex items-center justify-center flex-col overflow-y-auto">
        <div className="w-[60%] flex flex-col items-center min-h-fit">
          <div className=" flex w-[95%] gap-2 border-b-2 px-2 py-2 border-b-[#2C2C2C]">
            {filterData.map((item, idx) => (
              <FilterButton
                key={idx}
                getter={filter}
                setter={setFilter}
                name={item.name}
                logo={item.logo}
                logocolor1={item.logocolor}
              />
            ))}
          </div>
          {loading ? (
            <HashLoader color="white" />
          ) : error ? (
            <p className="text-red-400">
              {error?.message || "An error occurred."}
            </p>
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
        <div className="m-5" ref={ref}>
          <PropagateLoader color="white" size={10} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
