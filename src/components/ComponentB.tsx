import React, { useState, useEffect, type SetStateAction } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { EditorView } from "@codemirror/view";
// import { languages } from "../EditorConfig/Languages";
import { IoCodeSlash } from "react-icons/io5";
import { Dropdown } from "primereact/dropdown";
import { githubDark } from "@uiw/codemirror-theme-github";
import type { codeDataProp } from "../pages/Split";
import customEditorTheme from "../EditorConfig/CustomStyles";
import type { codeTemplate } from "../types/questionFormInterface";

interface EditorProps {
  preview: boolean;
  data: codeTemplate[];
  setCodeData: React.Dispatch<SetStateAction<codeDataProp>>;
}

export default function EditorWithStats({
  preview,
  data,
  setCodeData,
}: EditorProps) {
  const extensionObject = {
    javascript: javascript({ jsx: true }),
    python: python(),
    java: java(),
  };
  const [options, setoptions] = useState<codeTemplate>(data[0]);

  const handleChange = (e) => {
    setoptions(e.value);
    console.log(e.value.judge0Id);
    setCodeData((prev) => ({
      ...prev,
      languageId: e.value.judge0Id,
      label: e.value.label,
    }));
  };

  return (
    <div className="h-full w-full flex flex-col rounded-3xl  bg-[#1e1e1e] border border-gray-500">
      <div className="h-[5%] w-full rounded-t-3xl flex flex-row gap-3 items-center px-5 py-5 bg-[#333333]">
        <div className="flex justify-between items-center gap-2">
          <IoCodeSlash color="#60B229" size={23} />
          <p className=" text-xl">Code</p>
        </div>
      </div>

      <div className="px-2 py-1">
        <Dropdown
          options={data}
          optionLabel="id"
          value={options}
          onChange={(e) => handleChange(e)}
          placeholder="Javascript"
          className="gap-2 px-2 py-1 font-bold text-[#b5b5b5] hover:bg-[#333333] rounded"
          panelClassName="bg-[#2a2a2a] text-[#b5b5b5] px-2 font-bold"
        />
      </div>

      <div
        className="w-[100%] h-[96%]  bg-[#262626]
      rounded-b-3xl overflow-scroll shadow-lg flex flex-col "
      >
        <CodeMirror
          value={options.boilerPlate}
          height="100%"
          width="100%"
          readOnly={preview}
          theme={githubDark}
          extensions={[
            extensionObject[options.id],
            EditorView.lineWrapping,
            customEditorTheme,
          ]}
          onChange={(e) => {
            setCodeData((prev) => ({
              ...prev,
              code: e,
            }));
          }}
        />
      </div>
    </div>
  );
}

{
  /* Status bar */
}
{
  /* <div className="bg-[#2c2c2c] text-gray-300 text-sm px-4 py-2 flex justify-end">
  {stats.words} words | {stats.lines} lines
  </div> */
}
