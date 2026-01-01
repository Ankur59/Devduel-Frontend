import React, { useState } from "react";
import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import type {
  codeTemplate
} from "../../types/questionFormInterface";
import customEditorTheme from "../../EditorConfig/CustomStyles";
import { githubDark } from "@uiw/codemirror-theme-github";
import JavaLogo from "../icons/java";
import JsLogo from "../icons/javascript";
import PythonLogo from "../icons/python";
import type { commonPropsWithKey } from "./Basic";

const Template = ({ setData, setter, setKey }: commonPropsWithKey) => {
  const [jsCode, setJsCode] = useState<codeTemplate>({
    id: "javascript",
    label: "JavaScript (Node.js)",
    // extension: javascript({ jsx: true }),
    judge0Id: 63,
    boilerPlate: "",
  });
  const [pyCode, setPyCode] = useState<codeTemplate>({
    id: "python",
    label: "Python 3",
    //  extension: python(),
    judge0Id: 71,
    boilerPlate: "",
  });
  const [javaCode, setJavaCode] = useState<codeTemplate>({
    id: "java",
    label: "Java (OpenJDK 13.0.1)",
    // extension: java(),
    judge0Id: 62,
    boilerPlate: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      Templates: [jsCode, pyCode, javaCode],
    }));
    setter("Solution");
    setKey(2);
  };

  return (
    <div className="h-full w-full flex items-center justify-center  px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[700px] border border-[#676666] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* JavaScript Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Javascript</span>
            <span>
              <JsLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            value={jsCode.boilerPlate}
            height="300px"
            theme={githubDark}
            extensions={[
              javascript({ jsx: true }),
              EditorView.lineWrapping,
              customEditorTheme,
            ]}
            onChange={(value) =>
              setJsCode((prev) => ({
                ...prev,
                boilerPlate: value,
              }))
            }
          />
        </div>

        {/* Python Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Python</span>
            <span>
              <PythonLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            value={pyCode.boilerPlate}
            height="300px"
            theme={githubDark}
            extensions={[python(), EditorView.lineWrapping, customEditorTheme]}
            onChange={(value) =>
              setPyCode((prev) => ({
                ...prev,
                boilerPlate: value,
              }))
            }
          />
        </div>

        {/* Java Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Java</span>
            <span>
              <JavaLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            value={javaCode.boilerPlate}
            height="300px"
            theme={githubDark}
            extensions={[java(), EditorView.lineWrapping, customEditorTheme]}
            onChange={(value) =>
              setJavaCode((prev) => ({
                ...prev,
                boilerPlate: value,
              }))
            }
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-600 py-2 rounded-md font-semibold transition"
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default Template;
