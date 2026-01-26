import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import ProfileCard from "./Common/ProfileCard";
import StatsCard from "./Common/StatsCard";
import { FaEye, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaRegCheckSquare } from "react-icons/fa";
import { IoChatbubblesSharp } from "react-icons/io5";
import { TbBrandLeetcode } from "react-icons/tb";
import { TiStarFullOutline } from "react-icons/ti";

import Calender from "./Common/ActivityCalender";
import Languages from "./Common/Languages";
const RadialBar = lazy(() => import("../Charts/RadialBar/RadialBar"));
import Section from "./Common/Sections";
import Skills from "./Common/Skills";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import LoadingScreen from "../Loading";
import Social from "./Common/Social";
import { BsTwitterX } from "react-icons/bs";
import { type activityProps } from "./Common/ActivityCalender";
import { type listData, type Submission } from "./Common/Sections";
import useProfileQuery from "@/hooks/queries/useProfileQuery";
import { PropagateLoader } from "react-spinners";
import EditModal from "../EditProfile/Modal";

const Profile = () => {
  const [years] = useState([{ year: 2026 }, { year: 2025 }, { year: 2024 }]);

  const [selectedYear, setSelectedYear] = useState({ year: 2026 });

  const [fullActivity, setFullactivity] = useState<activityProps[]>([]);

  const [chartData, setChartData] = useState([]);

  const [activeView, setActiveView] = useState("Recent AC");

  const [sectionData, setSectionData] = useState<listData[] | Submission[]>([]);

  const [sectionLoading, setSectionLoading] = useState(false);

  const axiosPrivate = useAxiosPrivate();

  const { data, isLoading } = useProfileQuery();

  const socials: { icon: ReactNode; name: string }[] = [
    {
      icon: <TbBrandLeetcode color="var(--yellow)" />,
      name: data?.leetcode || "Not Provided",
    },
    {
      icon: <FaGithub color="var(--foreground)" />,
      name: data?.github || "Not Provided",
    },
    {
      icon: <FaLinkedin color="#0A66C2" />,
      name: data?.linkedIn || "Not Provided",
    },
    {
      icon: <BsTwitterX color="black" />,
      name: data?.twitter || "Not Provided",
    },
  ];

  useEffect(() => {
    const fetchSolvedQuestions = async () => {
      try {
        const response = await axiosPrivate.get("/activity/getSolvedQuestions");
        console.log(response.data.data);
        setChartData(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchSolvedQuestions();
  }, []);

  useEffect(() => {
    const handleGetSectionData = async () => {
      try {
        setSectionLoading(true);
        const response = await axiosPrivate.get(`/activityTab/${activeView}`);
        console.log("fgfgfg", response.data.data);
        const arr = Object.values(response.data.data)[0];

        setSectionData(arr as listData[] | Submission[]);
      } catch (error) {
        console.log(error);
      } finally {
        setSectionLoading(false);
      }
    };
    handleGetSectionData();
  }, [activeView]);

  const statsData = [
    {
      name: "Views",
      icon: <FaEye color="#0A84FF" />,
      value: 0,
      lastWeekData: 0,
    },
    {
      name: "Solutions",
      icon: <FaRegCheckSquare color="#64D2FF" />,
      value: 0,
      lastWeekData: 0,
    },
    {
      name: "Discussion",
      icon: <IoChatbubblesSharp color="#00B8A3" />,
      value: 0,
      lastWeekData: 0,
    },
    {
      name: "Reputation",
      icon: <TiStarFullOutline color="#FFA116" />,
      value: 0,
      lastWeekData: 0,
    },
  ];

  const languages = [
    {
      name: "javascript",
    },
  ];

  return (
    <div className="w-[90%] min-w-[301px] lg:w-[80%] gap-2 min-h-screen mt-23 flex flex-col lg:grid  lg:grid-cols-[1fr_3fr] p-2 self-start">
      {/* Container for the first ProfileCard */}
      <LoadingScreen loading={isLoading} />
      {/* <EditModal isModalOpen={true} /> */}
      <div className="bg-card rounded-2xl p-2 max-h-fit border border-[var(--border-dark)]">
        <ProfileCard
          firstName={data?.firstName || ""}
          lastName={data?.lastName || ""}
          userName={data?.userName || ""}
          bio={data?.bio || ""}
          avatar={data?.avatar || ""}
          rating={data?.rating || 0}
        />
        <Social data={socials} />
        <StatsCard data={statsData} />
        <Languages
          languages={languages}
          data={data?.details?.questionSolved?.length}
        />
        <Skills />
      </div>
      {/* Container for the second ProfileCard */}
      <div className="bg-background rounded-2xl p-2  flex-wrap space-y-5 overflow-x-hidden max-h-fit ">
        <Suspense
          fallback={
            <div>
              <PropagateLoader />
            </div>
          }
        >
          <RadialBar data={chartData} />
        </Suspense>

        <Calender
          year={years}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          fullActivity={fullActivity}
          setFullactivity={setFullactivity}
        />

        <Section
          activeView={activeView}
          setActiveView={setActiveView}
          sectionData={sectionData}
          loading={sectionLoading}
        />
      </div>
    </div>
  );
};

export default Profile;
