import ProfileCard from "./Common/ProfileCard";
import StatsCard from "./Common/StatsCard";
import { FaEye } from "react-icons/fa";
import { FaRegCheckSquare } from "react-icons/fa";
import { IoChatbubblesSharp } from "react-icons/io5";
import { TiStarFullOutline } from "react-icons/ti";

import Calender from "./Common/ActivityCalender";
import Languages from "./Common/Languages";

import RadialBar from "../Charts/RadialBar/RadialBar";
import Section from "./Common/Sections";

const Profile = () => {
  const easyData = [{ name: "Easy", solved: 5, total: 10, fill: "green" }];
  const mediumData = [{ name: "Medium", solved: 3, total: 8, fill: "yellow" }];

  const hardData = [{ name: "Hard", solved: 1, total: 5, fill: "red" }];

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
    {
      name: "python",
    },
  ];
  return (
    <div className="w-[90%] min-w-[301px] lg:w-[70%] gap-2 min-h-screen flex flex-col lg:grid  lg:grid-cols-[2fr_3fr] p-2 self-start">
      {/* Container for the first ProfileCard */}
      <div className="bg-[#282828] rounded-2xl p-2">
        {/* ProfileCard will determine this div's height */}
        <ProfileCard />
        <StatsCard data={statsData} />
        <Languages languages={languages} />
      </div>

      {/* Container for the second ProfileCard */}
      <div className="bg-[#1A1A1A] rounded-2xl p-2  flex-wrap space-y-5">
        <RadialBar />
        <Calender />{" "}
        <Section/>
      </div>
    </div>
  );
};

export default Profile;
