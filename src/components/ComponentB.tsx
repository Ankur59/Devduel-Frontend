import React, { type SetStateAction } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { EditorView } from "@codemirror/view";
import { IoCodeSlash } from "react-icons/io5";
import { Dropdown } from "primereact/dropdown";
import { githubDark } from "@uiw/codemirror-theme-github";
import type { codeDataProp } from "../pages/Split";
import customEditorTheme from "../EditorConfig/CustomStyles";
import type { codeTemplate } from "../types/questionFormInterface";
import { FileCodeIcon } from "lucide-react";

interface EditorProps {
  preview: boolean;
  data: codeTemplate[];
  code?: string;
  setCodeData: React.Dispatch<SetStateAction<codeDataProp>>;
  options: codeTemplate;
  setoptions: React.Dispatch<SetStateAction<codeTemplate>>;
}

export default function EditorWithStats({
  preview,
  // For all the options in dropdown
  data,
  // Source of truth for the editor so
  setCodeData,
  code,
  options,
  setoptions,
}: EditorProps) {
  const extensionObject = {
    javascript: javascript({ jsx: true }),
    python: python(),
    java: java(),
  };
  // const [options, setoptions] = useState<codeTemplate>(data[0]);

  // useEffect(() => {
  //   console.log("options", options);
  // }, [options]);
  const handleChange = (e: codeTemplate) => {
    console.log("this is eeeeeeee", e);
    setoptions(e);
    console.log(e);
    setCodeData({
      code: e.boilerPlate,
      languageId: e.judge0Id,
      label: e.label,
    });
  };

  return (
    <div className="h-full w-full flex flex-col overflow-hidden rounded-3xl  bg-[#1e1e1e] border border-gray-500">
      <div className="h-[5%] w-full rounded-t-3xl flex flex-row gap-3 items-center px-5 py-5 bg-[#333333]">
        <div className="flex justify-between items-center gap-2">
          <FileCodeIcon color="#24BA67" size={23} />
          <p className=" text-xl">Code</p>
        </div>
      </div>

      <div className="px-2 py-1">
        <Dropdown
          options={data}
          optionLabel="id"
          value={options}
          onChange={(e) => handleChange(e.value)}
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
          value={code}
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
