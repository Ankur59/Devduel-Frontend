import ProfileCard from "./Common/ProfileCard";
import StatsCard from "./Common/StatsCard";
import { FaEye, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaRegCheckSquare } from "react-icons/fa";
import { IoChatbubblesSharp } from "react-icons/io5";
import { TbBrandLeetcode } from "react-icons/tb";
import { TiStarFullOutline } from "react-icons/ti";

import Calender from "./Common/ActivityCalender";
import Languages from "./Common/Languages";

import RadialBar from "../Charts/RadialBar/RadialBar";
import Section from "./Common/Sections";
import Skills from "./Common/Skills";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { useQuery } from "@tanstack/react-query";
import { fetchProfile } from "../../services/profileService";
import LoadingScreen from "../Loading";
import { useEffect, useState, type ReactNode } from "react";
import Social from "./Common/Social";
import { BsTwitterX } from "react-icons/bs";
import { type activityProps } from "./Common/ActivityCalender";
import { type listData, type Submission } from "./Common/Sections";

const Profile = () => {
  const [years] = useState([{ year: 2025 }, { year: 1978 }]);
  const [selectedYear, setSelectedYear] = useState({ year: 2025 });
  const [fullActivity, setFullactivity] = useState<activityProps[]>([]);
  const [chartData, setChartData] = useState([]);
  const [activeView, setActiveView] = useState("Recent AC");
  const [sectionData, setSectionData] = useState<listData[] | Submission[]>([]);
  const [sectionLoading, setSectionLoading] = useState(false);
  const axiosPrivate = useAxiosPrivate();

  const { data, isLoading } = useQuery({
    queryKey: ["profile", "currentUser"],
    queryFn: () => fetchProfile(axiosPrivate),
  });
  const socials: { icon: ReactNode; name: string }[] = [
    {
      icon: <TbBrandLeetcode color="#f5b100" />,
      name: data?.leetcode || "Not Provided",
    },
    {
      icon: <FaGithub color="white" />,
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
      console.log("going");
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

  console.log("ghgh", data);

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
      <div className="bg-[#282828] rounded-2xl p-2 max-h-fit">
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
      <div className="bg-[#1A1A1A] rounded-2xl p-2  flex-wrap space-y-5 overflow-x-hidden max-h-fit ">
        <RadialBar data={chartData} />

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
