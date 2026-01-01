import React, { type SetStateAction } from "react";
import Descriptiontags from "../Descriptiontags";
import { CgNotes } from "react-icons/cg";
import { IoCodeSlash } from "react-icons/io5";
import { FaClockRotateLeft } from "react-icons/fa6";
import { CiBoxList } from "react-icons/ci";
import { FaEye, FaFlask } from "react-icons/fa";
import { VscGistSecret } from "react-icons/vsc";
import { BsFillTagsFill } from "react-icons/bs";

interface AddQuestionNavProps {
  getValue: string;
  setValue: React.Dispatch<SetStateAction<string>>;
  currentKey: number;
}
const AddQuestionNav = ({ getValue, currentKey }: AddQuestionNavProps) => {
  const value = [
    {
      name: "Basic",
      icons: <CgNotes size={20} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-blue-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Code Template",
      icons: <IoCodeSlash size={18} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-red-600",
      logoColor2: "text-gray-600",
    },
    {
      name: "Solution",
      icons: <FaClockRotateLeft size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-blue-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "MetaData",
      icons: <CiBoxList size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-yellow-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Public Testcase",
      icons: <FaFlask size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-green-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Private Testcase",
      icons: <VscGistSecret size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-red-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Tags",
      icons: <BsFillTagsFill size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-purple-400",
      logoColor2: "text-gray-600",
    },

    {
      name: "Preview",
      icons: <FaEye size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-teal-400",
      logoColor2: "text-gray-600",
    },
  ];
  return (
    <div className="flex justify-start  border border-[#676666] bg-[#282828] mt-10 gap-10 px-5  items-center rounded-2xl py-2">
      {value.map((item, idx) => (
        <Descriptiontags
          logoColor1={item.logoColor1}
          logoColor2={item.logoColor2}
          textColor1={item.textColor1}
          textColor2={item.textColor2}
          getter={getValue}
          key={idx}
          personalKey={idx}
          currentKey={currentKey}
          icon={item.icons}
          name={item.name}
        />
      ))}
    </div>
  );
};

export default AddQuestionNav;
