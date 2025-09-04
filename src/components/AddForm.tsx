import { useEffect, useState } from "react";
import { CgNotes } from "react-icons/cg";
import { FaClockRotateLeft, FaFlask } from "react-icons/fa6";
import Descriptiontags from "./Descriptiontags";
import { IoCodeSlash } from "react-icons/io5";
import { FaEye } from "react-icons/fa";
import { BsFillTagsFill } from "react-icons/bs";
import Basic from "./Forms/Basic";
import Template from "./Forms/Template";
import Solution from "./Forms/Solution";
import Testcase from "./Forms/Testcase";
import type { finalData } from "../types/questionFormInterface";
import Tags from "./Forms/Tags";
import Preview from "./Forms/Preview";
import { CiBoxList } from "react-icons/ci";
import MetaData from "./Forms/MetaData";

const AddForm = () => {
  const [data, setData] = useState<finalData>({
    title: "",
    description: "",
    difficulty: "",
    Templates: [],
    publicTestCase: [],
    privateTestCase: [],
    companyTags: [],
    topics: [],
    functionName: "",
    params: [],
    executionTime: 0,
  });

  useEffect(() => {
    console.log(data);
  }, [data]);
  const [getValue, setValue] = useState<string>("Basic");
  const value = [
    {
      name: "Basic",
      icons: <CgNotes color="blue" size={15} />,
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
    {
      name: "MetaData",
      icons: <CiBoxList />,
    },
    {
      name: "Preview",
      icons: <FaEye />,
    },
  ];
  return (
    <div className="w-max h-max   flex items-center justify-center flex-col gap-1 ">
      <div className="flex  border border-[#373737] bg-[#282828] gap-10 px-5 justify-center items-center rounded-2xl py-2">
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
      {getValue === "Preview" && (
        <div>
          <span className="text-green-500">
            This is how the user will see the question
          </span>
        </div>
      )}
      {getValue === "Basic" && <Basic setData={setData} setter={setValue} />}
      {getValue === "Code Template" && (
        <Template setData={setData} setter={setValue} />
      )}
      {getValue === "Solution" && (
        <Solution setData={setData} setter={setValue} />
      )}
      {getValue === "Test Case" && (
        <Testcase setData={setData} setter={setValue} />
      )}
      {getValue === "Tags" && <Tags setData={setData} setter={setValue} />}
      {getValue === "MetaData" && (
        <MetaData setData={setData} setter={setValue} />
      )}
      {getValue === "Preview" && <Preview data={data} getter={data} />}
    </div>
  );
};

export default AddForm;
