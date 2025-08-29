import { CgNotes } from "react-icons/cg";
import { IoMdBook } from "react-icons/io";
import { FaFlask } from "react-icons/fa6";
import { FaClockRotateLeft } from "react-icons/fa6";
import Descriptiontags from "./Descriptiontags";

export default function ComponentA({ data }) {
  const value = [
    {
      name: "Description",
      icons: <CgNotes color="blue" size={15} />,
    },
    {
      name: "Editorial",
      icons: <IoMdBook color="#854d0e" size={17} />,
    },
    {
      name: "Solutions",
      icons: <FaFlask color="blue" />,
    },
    {
      name: "Submission",
      icons: <FaClockRotateLeft color="blue" />,
    },
  ];
  return (
    <div className="h-full w-full border border-gray-500 rounded-3xl overflow-hidden">
      <div className="h-[5%] w-full rounded-t-3xl flex flex-row gap-3 items-center px-5 py-5 bg-[#333333]">
        {value.map((item, idx) => (
          <Descriptiontags key={idx} icon={item.icons} name={item.name} />
        ))}
      </div>
      <div className="h-[90%] w-full flex items-center bg-[#222323]  text-white px-[1px]  overflow-y-scroll overflow-x-hidden py-[15px]">
        <div
          className="question-description max-w-[800px] w-full"
          dangerouslySetInnerHTML={{ __html: data }}
        />
      </div>
      <div className="h-[5%] w-full bg-[#333333] rounded-b-3xl px-5 py-5"></div>
    </div>
  );
}
