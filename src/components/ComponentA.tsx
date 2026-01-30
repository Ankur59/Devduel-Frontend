import { CgNotes } from "react-icons/cg";
import { IoMdBook } from "react-icons/io";
import { FaFlask } from "react-icons/fa6";
import { FaClockRotateLeft } from "react-icons/fa6";
import Descriptiontags from "./Descriptiontags";
import { useEffect, useRef, useState } from "react";
import { GrScorecard } from "react-icons/gr";
import Result, { type feedback } from "./Result";
import { MdLabel } from "react-icons/md";
import Collapsible from "react-collapsible";
import { FaBuilding } from "react-icons/fa";
import Editorial from "./Editorial";
import CodeSolution, { type solution } from "./Solutions";
import Submissions, { type submissionData } from "./Submissions/Submissions";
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
  input: input;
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
  isSolved: boolean;
  companyTags: string[];
}
interface compAProps {
  data: string;
  finalExec?: finalExec;
  basicInfo?: QuestionProp;
  solutions: solution;
  questionId?: string;
  section?: string;
  feedback: feedback;
}
export default function ComponentA({
  data,
  finalExec,
  basicInfo,
  solutions,
  feedback,
  questionId,
  section,
}: compAProps) {
  
  const [getCurrent, setCurrent] = useState(section || "Description");
  const [topicsOpen, setTopicsOpen] = useState<boolean>(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [submissionInfo, setSubmissionInfo] = useState<submissionData[] | null>(
    null
  );
  useEffect(() => {
    if (section) {
      setCurrent(section);
    }
  }, [section]);
  const topicsRef = useRef<HTMLDivElement>(
    null
  ) as React.RefObject<HTMLDivElement>;

  const companyRef = useRef<HTMLDivElement>(
    null
  ) as React.RefObject<HTMLDivElement>;

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };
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
  useEffect(() => {
    console.log("fffff", questionId);
  }, [questionId]);
  return (
    <div className="h-full  w-full border  border-gray-500 rounded-3xl overflow-hidden">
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
        <div className="h-[95%] py-6 w-full flex gap-2 bg-[#222323] text-white px-1 overflow-y-scroll overflow-x-hidden flex-col">
          {/*  */}
          <div className="max-w-225 mx-5 flex justify-between items-center relative">
            <div className="font-bold text-2xl">
              {basicInfo?.questionId || 0}.
              {basicInfo?.title || "Question title"}
            </div>
            <div
              className={`${
                basicInfo?.isSolved === true ? "text-green-500" : "text-red-500"
              }`}
            >
              {basicInfo?.isSolved ? "Solved" : "Not Solved"}
            </div>
          </div>
          <div className="max-w-[900px] mx-5 flex items-center relative gap-3">
            <div
              className={`px-2.5 py-1 bg-[#333333] rounded-2xl text-white ${
                basicInfo?.difficulty === "Hard"
                  ? "text-red-600"
                  : basicInfo?.difficulty === "Medium"
                  ? "text-yellow-500"
                  : basicInfo?.difficulty === "Easy" && "text-green-500"
              }`}
            >
              {basicInfo?.difficulty}
            </div>
            <div onClick={() => scrollTo(companyRef)}>Companies</div>
            <div onClick={() => scrollTo(topicsRef)}>Topics</div>
          </div>

          <div
            className="question-description max-w-[800px] max-h-fit w-full flex flex-col"
            dangerouslySetInnerHTML={{ __html: data }}
          />

          <Collapsible
            open={false}
            trigger={
              <div
                ref={topicsRef}
                className="flex items-center  justify-between bg-[#2222323]  px-2 py-1 rounded font-bold cursor-pointer mx-auto  border-t border-t-[#454545]"
              >
                <span className="flex items-center gap-1">
                  <div>
                    <MdLabel />
                  </div>
                  <div className="font-normal">Topics</div>
                </span>

                <span
                  className={`transform transition-transform duration-300 ${
                    topicsOpen ? "rotate-0" : "rotate-180"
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
            <div className="flex gap-3">
              {basicInfo?.tags.map((item, idx) => (
                <div
                  key={idx}
                  className="text-gray-200 bg-[#353535]  border border-[#6a7282] px-3 rounded-2xl"
                >
                  {item}
                </div>
              ))}
            </div>
          </Collapsible>

          <Collapsible
            open={false}
            trigger={
              <div
                ref={companyRef}
                className="flex mt-2 items-center justify-between bg-[#2222323]  px-2 py-1 rounded font-bold cursor-pointer mx-auto  border-t border-t-[#454545] "
              >
                <span className="flex items-center gap-2">
                  <div>
                    <FaBuilding />
                  </div>
                  <div className="font-normal">Companies</div>
                </span>

                <span
                  className={`transform transition-transform duration-300 ${
                    companyOpen ? "rotate-0" : "rotate-180"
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
            onOpen={() => setCompanyOpen(true)}
            onClose={() => setCompanyOpen(false)}
            contentInnerClassName="gap-2 flex px-5 flex-wrap"
            transitionTime={150}
          >
            <div className="flex gap-3">
              {basicInfo?.companyTags.map((item, idx) => (
                <div
                  key={idx}
                  className="text-gray-200 bg-[#353535]  border border-[#6a7282] px-3 rounded-2xl"
                >
                  {item}
                </div>
              ))}
            </div>
          </Collapsible>
        </div>
      )}

      {finalExec && getCurrent === "Result" && (
        <Result data={finalExec} feedback={feedback} />
      )}
      {getCurrent === "Editorial" && <Editorial />}
      {/* Here give the new solution component or use this solution component */}
      {getCurrent === "Solutions" && <CodeSolution data={solutions} />}
      {getCurrent === "Submission" && questionId && (
        <Submissions
          questionId={questionId}
          getter={submissionInfo}
          setter={setSubmissionInfo}
        />
      )}
    </div>
  );
}

export type { finalExec, QuestionProp };
