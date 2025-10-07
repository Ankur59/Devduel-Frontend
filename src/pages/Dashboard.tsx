import QuestionCard from "../components/QuestionCard";
import { PuffLoader } from "react-spinners";
import useFetchQuestions from "../hooks/useFetchQuestions";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { RxLetterCaseUppercase } from "react-icons/rx";

import { MdDataArray } from "react-icons/md";
import FilterButton from "../components/Buttons/FilterButton";
import { FaPlus } from "react-icons/fa6";
import { FaBoxArchive } from "react-icons/fa6";
import { useInView } from "react-intersection-observer";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { FaStar } from "react-icons/fa";
import FeatureCard from "../components/UpcomingCards/Cards";
import BasicDateCalender from "../components/Calender/DateCalender";
import ModalComp from "../components/ListModal/Modal";
import NewModalComp from "../components/NewListModal/NewListModal";

import { AxiosError } from "axios";
import { toast } from "react-toastify";
import MyLists from "../components/ListsCard/ListCard";
import useQuestionLists from "@/hooks/useQuestionList";

interface newListProps {
  title: string;
  description: string;
}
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
  const { listNames, handleListNames, listData, handleAllList } =
    useQuestionLists();
  const axiosPrivate = useAxiosPrivate();

  const [filter, setFilter] = useState<string>("All Topics");
  const [requested, setRequested] = useState<boolean>(false);
  const [calenderLoading, setCalenderLoading] = useState<boolean>(false);
  const timerId = useRef<number | null>(null);
  const [calendarStreak, setCalendarStreak] = useState([]);

  // For Add to list modal
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  // const [listNames, setListNames] = useState(["No Lists Found"]);
  const [addingListItem, setAddingItem] = useState(false);
  const [selectedList, setSelectedList] = useState<string>("");
  //

  const idRef = useRef<string | null>(null);

  // For new list modal
  const [newModalOpen, setNewModalOpen] = useState<boolean>(false);

  const [listInfo, setListInfo] = useState<newListProps>({
    title: "",
    description: "",
  });
  const [listLoading, setListLoading] = useState<boolean>(false);
  //
  // const [listData, setListData] = useState([
  //   {
  //     title: "",
  //     visibility: "",
  //     _id: "",
  //   },
  // ]);

  console.log("this is data", data);
  useEffect(() => {
    handleListNames();
    handleAllList();
  }, []);

  useEffect(() => {
    console.log("called with this filter", filter);
    handleGetQuestions(filter);
  }, [filter]);

  // const handleAllList = async () => {
  //   try {
  //     const response = await axiosPrivate.get("/lists/getAllList");
  //     if (response.data.statusCode === 201) {
  //       console.log("here", response.data.message);
  //       setListData(response.data.message);
  //     }
  //   } catch (error) {
  //     if (error instanceof AxiosError) {
  //       console.log("lklk", error);
  //     }
  //   }
  // };
  const { ref, inView } = useInView({
    threshold: 1,
  });
  const handleStreakCall = async (year: string, month: string) => {
    try {
      const response = await axiosPrivate.post("/streak/getStreakData", {
        year,
        month,
      });
      const formatted = response.data.data?.streak?.map(
        (item) => item.dayOfMonth
      );
      setCalendarStreak(formatted);
    } catch (error) {
      console.log(error);
    } finally {
      setCalenderLoading(false);
    }
  };

  const debounceCalls = (
    fn: (year: string, month: string) => Promise<void>,
    time: number
  ) => {
    return function (...args: Parameters<typeof fn>): void {
      if (timerId.current) {
        clearTimeout(timerId.current);
      }
      setCalenderLoading(true);
      const newTimerId = window.setTimeout(() => {
        fn(...args);
      }, time);
      timerId.current = newTimerId;
    };
  };

  const debounceIt = debounceCalls(handleStreakCall, 1000);

  // For lists names
  // const handleListNames = async () => {
  //   try {
  //     const response = await axiosPrivate.get("/lists/getListNames");
  //     setListNames(response.data.message);
  //   } catch (error) {
  //     if (error instanceof AxiosError) {
  //       console.log("list name getting eror", error);
  //     }
  //   }
  // };

  const handleMoreLoading = async (Topic: string) => {
    try {
      setRequested(true);
      const response = await axiosPrivate.get("/questions/getallquestion", {
        params: {
          lastId: nextIndex,
          ...(Topic !== "All Topics" && { filter: filter }),
        },
      });
      setData((prev) => [...prev, ...response.data.data.questions]);
      setNextIndex(response.data.data.nextId);
      // }, 1000);
    } catch (error) {
      console.log("ee", error);
    } finally {
      setRequested(false);
    }
  };

  useEffect(() => {
    if (inView === true && requested === false && data.length > 0) {
      handleMoreLoading(filter);
    }
  }, [inView]); //for testing

  const handleNewListSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setListLoading(true);
      const response = await axiosPrivate.post("/lists/createList", {
        title: listInfo.title,
        description: listInfo.description,
      });
      if (response?.data?.statusCode === 201) {
        toast.success(response?.data?.message);
        setListInfo({ title: "", description: "" });
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message || "cannot create list");
      }
    } finally {
      setListLoading(false);
      handleAllList();
    }
  };

  const filterData = [
    {
      name: "All Topics",
      logo: <FaBoxArchive />,
      // A versatile, classic blue
      logocolor: "#007bff",
    },
    {
      name: "Arrays",
      logo: <MdDataArray size={20} />,
      // A vibrant, energetic green
      logocolor: "#28a745",
    },
    {
      name: "Strings",
      logo: <RxLetterCaseUppercase size={20} />,
      // A deep, trustworthy purple/indigo
      logocolor: "#6f42c1",
    },
  ];
  const handleModalClose = () => {
    setModalOpen(false);
    idRef.current = null;
    setSelectedList("");
  };
  const handleSendIdToList = (id: string) => {
    idRef.current = id;
    setModalOpen(true);
  };
  const handleNewListItem = async () => {
    try {
      setAddingItem(true);
      const response = await axiosPrivate.post("/lists/addToList", {
        listName: selectedList,
        questionId: idRef.current,
      });
      if (response.data.statusCode === 200) {
        toast.success(response.data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message);
      }
    } finally {
      setAddingItem(false);
    }
  };

  const handleNewModalClose = () => {
    setNewModalOpen(false);
    setListInfo({ title: "", description: "" });
  };
  return (
    // Parent of the page things
    <div className="flex flex-col lg:flex-row min-h-screen w-screen bg-[#1A1A1A] pt-30  text-white items-center justify-center gap-5 ">
      <ModalComp
        handleClose={handleModalClose}
        open={modalOpen}
        data={listNames}
        setter={setSelectedList}
        handleSubmit={handleNewListItem}
        loading={addingListItem}
      />

      <NewModalComp
        open={newModalOpen}
        handleClose={handleNewModalClose}
        getter={listInfo}
        setter={setListInfo}
        handleSubmit={handleNewListSubmit}
        loading={listLoading}
      />
      {/* <NewList /> */}
      {/* Wrapper of all the things in the center */}
      <button
        onClick={() => setNewModalOpen(true)}
        className="fixed right-15 bottom-10 px-2 py-2 rounded-full bg-[#3d7b55] cursor-pointer"
      >
        <FaPlus size={23} />
      </button>
      <div className="min-w-[70%] flex flex-col items-center justify-center min-h-[100vh] gap-5 ">
        {/*  */}
        <div className="w-[100%] gap-5 flex flex-col  items-center justify-center ">
          <div className="w-[90%]  px-4 py-2 flex flex-col gap-5">
            {/*  */}
            <div className="max-w-fit px-5 py-2 rounded-2xl  flex gap-2 items-center justify-center  text-[#d1cece] bg-[#313131] ">
              <div>
                <FaStar color="#FAC800" />
              </div>
              <div>Upcoming Features</div>
            </div>
            <div className="h-full w-full flex gap-5">
              <FeatureCard
                buttonLabel="Know more"
                description="Join 1v1 arena to test your skills"
                title="DSA Battles"
              />
              <FeatureCard
                buttonLabel="Know more"
                description="Analyze your code with AI and get suggestions"
                title="AI Analyzer"
              />
            </div>

            {/*  */}
          </div>
        </div>
        {/*  */}
        <div className="w-[100%] gap-5 flex flex-col  items-center justify-center ">
          <div className="w-[90%]  px-4 py-2 flex flex-col gap-5"></div>
        </div>
        {/*  */}
        {/* This is the main content area that will scroll independently */}
        <div className="flex-1 w-full flex items-center justify-center flex-col overflow-y-auto">
          <div className="w-[90%] flex flex-col items-center min-h-fit">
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
              <div className="mt-4">
                {" "}
                <PuffLoader color="white" size={27} />
              </div>
            ) : error ? (
              <p className="text-red-400">
                {error?.message || "An error occurred."}
              </p>
            ) : data ? (
              <>
                <div className="w-[95%] max-h-max p-4  bg-[#272727] flex justify-between cursor-pointer">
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
                {data.map((item, idx) => (
                  <QuestionCard
                    key={idx}
                    acRate={item.acRate}
                    difficulty={item.difficulty}
                    id={idx}
                    uniqueId={item._id}
                    number={item.questionId}
                    title={item.titleSlug}
                    handleAddToList={handleSendIdToList}
                    isSolved={item.isSolved}
                  />
                ))}
              </>
            ) : (
              <p>No data available.</p>
            )}
          </div>
          <div className="m-5" ref={ref}>
            {/* <PropagateLoader color="white" size={10} /> Uncomment this later*/}
          </div>
        </div>
      </div>
      <div className="hidden lg:flex max-w-[30%] h-full self-start lg:flex-col gap-6 ">
        <div className="bg-[#282828] rounded-xl">
          <BasicDateCalender
            handleMonthChange={debounceIt}
            highlightedDays={calendarStreak}
            loading={calenderLoading}
          />
        </div>
        <div>
          {" "}
          <MyLists items={listData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



















{
  /* <div className="w-[60%]  gap-5 flex flex-col items-start min-h-fit "> */
}
{
  /* <div className="max-w-fit px-5 py-2 rounded-2xl max-h-fit flex gap-2 items-center content-center text-[#d1cece] bg-[#313131] ">
                <div>
                  <MdAutoGraph color="#59A849" />
                </div>
                <div>Weekly Performance</div>
              </div> */
}
{
  /* </div> */
}
