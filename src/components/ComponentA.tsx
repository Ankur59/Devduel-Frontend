import { CgNotes } from "react-icons/cg";
import { IoMdBook } from "react-icons/io";
import { FaFlask } from "react-icons/fa6";
import { FaClockRotateLeft } from "react-icons/fa6";
import Descriptiontags from "./Descriptiontags";
import { useState } from "react";

export default function ComponentA({ data }) {
  const [getCurrent, setCurrent] = useState("Description");

  const value = [
    {
      name: "Description",
      icons: <CgNotes size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-blue-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Editorial",
      icons: <IoMdBook size={17} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-yellow-500",
      logoColor2: "text-gray-600",
    },
    {
      name: "Solutions",
      icons: <FaFlask size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-green-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Submission",
      icons: <FaClockRotateLeft size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-purple-400",
      logoColor2: "text-gray-600",
    },
  ];

  return (
    <div className="h-full w-full border border-gray-500 rounded-3xl overflow-hidden">
      <div className="h-[5%] w-full rounded-t-3xl flex flex-row gap-3 items-center px-5 py-5 bg-[#333333]">
        {value.map((item, idx) => (
          <Descriptiontags
            key={idx}
            getter={getCurrent}
            setter={setCurrent}
            icon={item.icons}
            name={item.name}
            textColor1={item.textColor1}
            textColor2={item.textColor2}
            logoColor1={item.logoColor1}
            logoColor2={item.logoColor2}
          />
        ))}
      </div>

      {getCurrent === "Description" && (
        <div className="h-[90%] w-full flex items-center bg-[#222323] text-white px-[1px] overflow-y-scroll overflow-x-hidden py-[15px]">
          <div
            className="question-description max-w-[800px] w-full"
            dangerouslySetInnerHTML={{ __html: data }}
          />
        </div>
      )}

      <div className="h-[5%] w-full bg-[#333333] rounded-b-3xl px-5 py-5"></div>
    </div>
  );
}
