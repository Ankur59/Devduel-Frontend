import { useEffect, useState } from "react";
import { CgNotes } from "react-icons/cg";
import { FaClockRotateLeft, FaFlask } from "react-icons/fa6";
import Descriptiontags from "./Descriptiontags";
import { IoCodeSlash } from "react-icons/io5";
import { VscGistSecret } from "react-icons/vsc";
import { FaEye } from "react-icons/fa";
import { BsFillTagsFill } from "react-icons/bs";
import Basic from "./Forms/Basic";
import Template from "./Forms/Template";
import Solution from "./Forms/Solution";
import PublicTest from "./Forms/PublicTest";
import type { finalData } from "../types/questionFormInterface";
import Tags from "./Forms/Tags";
import Preview from "./Forms/Preview";
import { CiBoxList } from "react-icons/ci";
import MetaData from "./Forms/MetaData";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import PrivateTest from "./Forms/PrivateTest";
import { PuffLoader } from "react-spinners";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

const AddForm = () => {
  const axiosPrivate = useAxiosPrivate();
  const [data, setData] = useState<finalData>({
    title: "",
    description: "sdfsdfsdf",
    difficulty: "",
    Templates: [],
    publicTestCase: [],
    privateTestCase: [],
    companyTags: [],
    topics: [],
    solutions: { java: "", python: "", javascript: "" },
    functionName: "",
    params: [],
    executionTime: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log(data);
  }, [data]);
  const [getValue, setValue] = useState<string>("Basic");

  const handleSubmit = async () => {
    setLoading(true);
    setTimeout(async () => {
      try {
        const response = await axiosPrivate.post("/questions/createquestion", {
          title: data.title,
          description: data.description,
          difficulty: data.difficulty,
          templates: data.Templates, // careful with naming (Templates vs templates)
          publicTestCase: data.publicTestCase,
          privateTestCase: data.privateTestCase,
          companyTags: data.companyTags,
          topics: data.topics,
          solution: data.solutions,
          functionName: data.functionName,
          params: data.params,
          timeLimit: data.executionTime,
        });
        if (response.status === 201) {
          toast.success(response.statusText);
        }
      } catch (err) {
        if (err instanceof AxiosError) toast.error("Something Went Wrong");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  const value = [
    {
      name: "Basic",
      icons: <CgNotes size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-blue-400",
      logoColor2: "text-gray-600",
    },
    {
      name: "Code Template",
      icons: <IoCodeSlash size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-red-400",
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
    <div className="w-max h-max   flex items-center justify-center flex-col gap-1 ">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md z-50">
          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 shadow-lg">
            <PuffLoader color="#4ade80" size={80} />
            <p className="mt-4 text-white font-mono text-sm tracking-widest">
              Sending Review For...
            </p>
          </div>
        </div>
      )}
      <div className="flex  border border-[#373737] bg-[#282828] gap-10 px-5 justify-center items-center rounded-2xl py-2">
        {value.map((item, idx) => (
          <Descriptiontags
            logoColor1={item.logoColor1}
            logoColor2={item.logoColor2}
            textColor1={item.textColor1}
            textColor2={item.textColor2}
            setter={setValue}
            getter={getValue}
            key={idx}
            icon={item.icons}
            name={item.name}
          />
        ))}
      </div>
      {getValue === "Preview" ? (
        !data.publicTestCase?.length ||
        !data.Templates?.length ||
        !data.description ? (
          <div className="">Not Enough Data</div>
        ) : (
          <div>
            <span className="text-green-500">
              This is how the user will see the question
            </span>
            <button
              className="px-2 py-2 bg-green-600 mx-2 my-1 rounded-2xl font-bold hover:cursor-pointer"
              onClick={handleSubmit}
            >
              Final Submit
            </button>
          </div>
        )
      ) : null}

      {getValue === "Basic" && <Basic setData={setData} setter={setValue} />}

      {getValue === "Code Template" && (
        <Template setData={setData} setter={setValue} />
      )}
      {getValue === "Solution" && (
        <Solution setData={setData} setter={setValue} />
      )}
      {getValue === "MetaData" && (
        <MetaData setData={setData} setter={setValue} />
      )}
      {getValue === "Public Testcase" && (
        <PublicTest setData={setData} setter={setValue} params={data.params} />
      )}
      {getValue === "Private Testcase" && (
        <PrivateTest setData={setData} setter={setValue} params={data.params} />
      )}
      {getValue === "Tags" && <Tags setData={setData} setter={setValue} />}

      {getValue === "Preview" ? (
        !data.publicTestCase?.length ||
        !data.Templates?.length ||
        !data.description ? (
          <div className="w-screen h-screen flex text-white  backdrop-blur-sm items-center justify-center">
            Not Enough Data
          </div>
        ) : (
          <Preview getter={data} />
        )
      ) : null}
    </div>
  );
};

export default AddForm;
