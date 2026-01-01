import React, { useState } from "react";
import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import customEditorTheme from "../../EditorConfig/CustomStyles";
import JsLogo from "../icons/javascript";
import { githubDark } from "@uiw/codemirror-theme-github";
import PythonLogo from "../icons/python";
import JavaLogo from "../icons/java";
import type { commonPropsWithKey } from "./Basic";

const Solution = ({ setData, setter, setKey }: commonPropsWithKey) => {
  const [jsSolution, setJsSolution] = useState("");
  const [pySolution, setPySolution] = useState("");
  const [javaSolution, setJavaSolution] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      solutions: {
        javascript: jsSolution,
        python: pySolution,
        java: javaSolution,
      },
    }));
    console.log("Solutions saved!");
    setter("MetaData"); // go to next step after solution
    setKey(3);
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[700px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* JavaScript Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Javascript Solution</span>
            <span>
              <JsLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            value={jsSolution}
            height="300px"
            theme={githubDark}
            extensions={[
              javascript({ jsx: true }),
              EditorView.lineWrapping,
              customEditorTheme,
            ]}
            onChange={(value) => setJsSolution(value)}
          />
        </div>

        {/* Python Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Python Solution</span>
            <span>
              <PythonLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            value={pySolution}
            theme={githubDark}
            height="300px"
            extensions={[python(), EditorView.lineWrapping, customEditorTheme]}
            onChange={(value) => setPySolution(value)}
          />
        </div>

        {/* Java Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Java Solution</span>
            <span>
              <JavaLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            value={javaSolution}
            height="300px"
            theme={githubDark}
            extensions={[java(), EditorView.lineWrapping, customEditorTheme]}
            onChange={(value) => setJavaSolution(value)}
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

export default Solution;
