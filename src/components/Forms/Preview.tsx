import ComponentC from "../ComponentC";
import Split from "react-split";
import ComponentB from "../ComponentB";
import { useState } from "react";
import {
  type codeTemplate,
  type finalData,
} from "../../types/questionFormInterface";
import PreviewA from "./Preview/PreviewA";
interface PreviewProps {
  getter: finalData;
  // basicInfo: QuestionProp;
}
const Preview = ({ getter }: PreviewProps) => {
  const [basicInfo] = useState({
    difficulty: getter.difficulty || "Unknown",
    title: getter.title || "Not Found",
    questionId: "0",
    tags: getter.topics || ["Not found"],
    isSolved: false,
    companyTags: getter.companyTags || ["No tags"],
  });
  const [options, setOptions] = useState<codeTemplate>({
    id: "javascript",
    label: "Javascript",
    _id: "sjdfsdf8h4b7bf",
    // extension: La,Support;
    judge0Id: 63,
    boilerPlate: "some code",
  });
  const [, setCodeData] = useState({
    languageId: 63,
    label: "JavaScript (Node.js)",
    code: getter.solutions.javascript || "",
  });
  const [section] = useState("Testcase");

  return (
    <div className="h-screen w-screen  p-2 overflow-y-hidden bg-[black]">
      {/* <NavBar /> */}
      <Split
        direction="vertical"
        sizes={[70, 30]}
        minSize={10}
        gutter={(_, direction) => {
          const el = document.createElement("div");
          el.className = `my-gutter ${direction}`;
          return el;
        }}
        gutterSize={8}
        cursor="row-resize"
        className="flex flex-col h-full"
      >
        {/* TOP: horizontal split */}
        <Split
          direction="horizontal"
          sizes={[50, 50]}
          minSize={100}
          gutterSize={8}
          gutter={(_, direction) => {
            const el = document.createElement("div");
            el.className = `my-gutter ${direction}`;
            return el;
          }}
          cursor="col-resize"
          className="flex h-full rounded-3xl"
        >
          <PreviewA
            data={getter.description}
            solutions={getter.solutions}
            basicInfo={basicInfo}
          />
          <ComponentB
            preview={true}
            data={getter.Templates}
            setCodeData={setCodeData}
            options={options}
            setoptions={setOptions}
          />
        </Split>

        {/* BOTTOM panel */}
        <ComponentC testCase={getter.publicTestCase} section={section} />
      </Split>
    </div>
  );
};

export default Preview;
