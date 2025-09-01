import { useState, useCallback, useEffect } from "react";
import CodeMirror from "@uiw/react-codemirror";

import { EditorView } from "@codemirror/view";
import { languages } from "../EditorConfig/Languages";
import { IoCodeSlash } from "react-icons/io5";
import { Dropdown } from "primereact/dropdown";
import { javascript } from "@codemirror/lang-javascript";
import { githubDark } from "@uiw/codemirror-theme-github";
import type { languageProps, statsProps } from "../types/languageInterface";
import customEditorTheme from "../EditorConfig/CustomStyles";

export default function EditorWithStats({ preview }) {
  const [value, setValue] = useState("console.log('hello world!');");
  const [stats, setStats] = useState<statsProps>({ words: 0, lines: 1 });

  useEffect(() => {
    console.log(value);
  }, [value]);

  const [options, setoptions] = useState<languageProps>({
    id: "javascript",
    label: "JavaScript (Node.js)",
    extension: javascript({ jsx: true }),
    judge0Id: 63,
    boilerplate: `// JavaScript program
    function main() {
    console.log("Hello, JavaScript!");
}

    main();`,
  });

  const handleChange = (e) => {
    setoptions(e.value);
    console.log("this is e", e);
  };
  const onChange = useCallback((val) => {
    setValue(val);

    // count words (split by whitespace) & lines (split by newlines)
    const words = val.trim() ? val.trim().split(/\s+/).length : 0;
    const lines = val.split(/\r\n|\r|\n/).length;

    setStats({ words, lines });
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col rounded-3xl  bg-[#1e1e1e] overflow-hidden ">
      <div className="h-[7%] bg-[#333333] w-[100%] justify-between flex px-4 items-center rounded-t-3xl">
        <div className="flex justify-between items-center gap-2">
          <IoCodeSlash color="#60B229" size={23} />
          <p className=" text-xl">Code</p>
        </div>
        <div></div>
      </div>

      <div className="px-2 py-1">
        <Dropdown
          options={languages}
          optionLabel="id"
          value={options}
          onChange={(e) => handleChange(e)}
          placeholder="Javascript"
          className="gap-2 px-2 py-1 font-bold text-[#b5b5b5] hover:bg-[#333333] rounded"
          panelClassName="bg-[#2a2a2a] text-[#b5b5b5] px-2 font-bold"
        />
      </div>

      <div className="w-[100%] h-[75%]  bg-[#262626] overflow-hidden shadow-lg flex flex-col ">
        <CodeMirror
          value={options.boilerplate}
          height="100%"
          width="100%"
          readOnly={preview}
          theme={githubDark}
          extensions={[
            options.extension,
            EditorView.lineWrapping,
            customEditorTheme,
          ]}
          onChange={onChange}
        />

        {/* Status bar */}
        {/* <div className="bg-[#2c2c2c] text-gray-300 text-sm px-4 py-2 flex justify-end">
          {stats.words} words | {stats.lines} lines
        </div> */}
      </div>
    </div>
  );
}
