import { CgNotes } from "react-icons/cg";
import { IoMdBook } from "react-icons/io";
import { FaFlask } from "react-icons/fa6";
import { FaClockRotateLeft } from "react-icons/fa6";
import Descriptiontags from "./Descriptiontags";
import { useState } from "react";
import { GrScorecard } from "react-icons/gr";
import Result from "./Result";
import { MdLabel } from "react-icons/md";
import Collapsible from "react-collapsible";
interface params {
  id: number;
  param: string;
  type: string;
  value: string;
  _id: string;
}
interface input {
  id: number;
  output: string;
  _id: string;
  params: params[];
}
interface output {
  success: boolean;
  expected: string;
  function: string;
  got: string;
  input: input[];
  passed: number;
  total: number;
}
interface finalExec {
  memory: string | number;
  status: string;
  output: output[];
  time: number | string;
}
interface QuestionProp {
  difficulty: string;
  title: string;
  questionId: string;
  tags: string[];
}
interface compAProps {
  data: string;
  finalExec?: finalExec;
  basicInfo: QuestionProp;
}
export default function ComponentA({ data, finalExec, basicInfo }: compAProps) {
  const [getCurrent, setCurrent] = useState("Description");
  const [topicsOpen, setTopicsOpen] = useState<boolean>(false);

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
      name: "Result",
      icons: <GrScorecard size={15} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-red-500", // active (focused)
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
        <div className="h-[90%] w-full flex gap-2 bg-[#222323] text-white px-1 overflow-y-scroll overflow-x-hidden py-[15px] flex-col">
          {/*  */}
          <div className="max-w-[900px] mx-5 flex justify-between items-center relative">
            <div className="font-bold text-2xl">
              {basicInfo.questionId}.{basicInfo.title}
            </div>
            <div className="text-green-500">Solved</div>
          </div>
          <div className="max-w-[900px] mx-5 flex items-center relative">
            <div
              className={`px-2 py-2 bg-[#1D1F20] text-white ${
                basicInfo.difficulty === "Hard"
                  ? "text-red-600"
                  : basicInfo.difficulty === "Medium"
                  ? "text-yellow-500"
                  : basicInfo.difficulty === "Easy" && "text-green-500"
              }`}
            >
              {basicInfo.difficulty}
            </div>
          </div>

          <div
            className="question-description max-w-[800px] max-h-fit w-full flex flex-col"
            dangerouslySetInnerHTML={{ __html: data }}
          />
          <Collapsible
            open={true}
            trigger={
              <div className="flex items-center justify-between bg-[#2222323] max-w-[900px] px-2 py-1 rounded font-bold cursor-pointer mx-auto  border-t border-t-[#454545]">
                <span className="flex items-center gap-1">
                  <div>
                    <MdLabel />
                  </div>
                  <div className="font-normal">Tags</div>
                </span>

                <span
                  className={`transform transition-transform duration-300 ${
                    topicsOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="1.3em"
                    height="1.3em"
                    fill="currentColor"
                    className="origin-center transition-transform rotate-180"
                    data-darkreader-inline-fill=""
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.293 9.293a1 1 0 111.414 1.414l-5 5a1 1 0 01-1.414 0l-5-5a1 1 0 011.414-1.414L12 13.586l4.293-4.293z"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                </span>
              </div>
            }
            onOpen={() => setTopicsOpen(true)}
            onClose={() => setTopicsOpen(false)}
            contentInnerClassName="gap-2 flex px-5 flex-wrap"
            transitionTime={150}
          >
            <div>
              {basicInfo.tags.map((item, idx) => (
                <div key={idx} className="text-gray-400 text-[">{item}</div>
              ))}
            </div>
          </Collapsible>
        </div>
      )}

      {finalExec && getCurrent === "Result" && <Result data={finalExec} />}

      <div className="h-[5%] w-full bg-[#333333] rounded-b-3xl px-5 py-5"></div>
    </div>
  );
}

export type { finalExec };
