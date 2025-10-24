// ComponentC.jsx

import { FaTerminal } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import Descriptiontags from "./Descriptiontags";
import { useEffect, useState } from "react";
import TestCases from "./TestCaseHeading";
import Testresult, { type TestResult } from "./ExecutionBottom/Testresult";
import type { finalData } from "@/types/questionFormInterface";
interface compCProps {
  testCase: finalData["publicTestCase"];
  section: string;
  results?: TestResult | string;
}
export default function ComponentC({ testCase, section, results }: compCProps) {
  const [currentSection, setCurrentSection] = useState(section);
  const [currentCase, setCurrentCase] = useState(0);
  useEffect(() => {
    console.log("hghghgh", results);
  }, [results]);
  useEffect(() => {
    console.log("changed", section);
  }, [section]);
  const value = [
    {
      name: "Testcase",
      icons: <FaTerminal size={15} />,
      textColor1: "text-white", // focused
      textColor2: "text-gray-400", // not focused
      logoColor1: "text-green-400", // focused icon
      logoColor2: "text-gray-600", // not focused icon
    },
    {
      name: "Testresult",
      icons: <IoMdCheckboxOutline size={17} />,
      textColor1: "text-white",
      textColor2: "text-gray-400",
      logoColor1: "text-green-400",
      logoColor2: "text-gray-600",
    },
  ];

  // function setCurrent(value: SetStateAction<string>): void {
  //   throw new Error("Function not implemented.");
  // }
  return (
    <div className="h-full w-full bg-[#222323] font-mono border border-gray-500 overflow-auto rounded-3xl">
      <div className="h-[5%] w-full rounded-t-3xl flex flex-row gap-3 items-center px-5 py-5 bg-[#333333]">
        {value.map((item, idx) => (
          <Descriptiontags
            key={idx}
            getter={currentSection}
            setter={setCurrentSection}
            icon={item.icons}
            name={item.name}
            textColor1={item.textColor1}
            textColor2={item.textColor2}
            logoColor1={item.logoColor1}
            logoColor2={item.logoColor2}
          />
        ))}
      </div>

      {currentSection === "Testcase" && (
        <TestCases
          currentCase={currentCase}
          setCurrentCase={setCurrentCase}
          publicTestCase={testCase}
        />
      )}

      {currentSection === "Testresult" && results && (
        <Testresult
          currentCase={currentCase}
          setCurrentCase={setCurrentCase}
          result={results}
        />
      )}
    </div>
  );
}
