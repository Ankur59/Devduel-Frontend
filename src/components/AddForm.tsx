import React, { useState } from "react";
import { CgNotes } from "react-icons/cg";
import { FaClockRotateLeft, FaFlask } from "react-icons/fa6";
import { IoMdBook } from "react-icons/io";
import Descriptiontags from "./Descriptiontags";
import { IoCodeSlash } from "react-icons/io5";
import { BsFillTagsFill } from "react-icons/bs";
import Basic from "./Forms/Basic";

const AddForm = () => {
  const [getValue, setValue] = useState<string>("Basic");
  const value = [
    {
      name: "Basic",
      icons: <CgNotes color="blue" size={15} />,
    },
    {
      name: "Examples",
      icons: <IoMdBook color="#854d0e" size={17} />,
    },
    {
      name: "Code Template",
      icons: <IoCodeSlash color="red" />,
    },
    {
      name: "Solution",
      icons: <FaClockRotateLeft color="blue" />,
    },
    {
      name: "Test Case",
      icons: <FaFlask color="green" />,
    },
    {
      name: "Tags",
      icons: <BsFillTagsFill color="purple" />,
    },
  ];
  return (
    <div className="w-max h-max   flex items-center justify-center flex-col gap-1 ">
      <div className="flex  border border-[#373737] bg-[#282828] gap-10 px-5  rounded-2xl py-2">
        {value.map((item, idx) => (
          <Descriptiontags
            setter={setValue}
            getter={getValue}
            key={idx}
            icon={item.icons}
            name={item.name}
          />
        ))}
      </div>
      {getValue === "Basic" && <Basic />}
    </div>
  );
};

export default AddForm;
