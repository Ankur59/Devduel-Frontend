import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import type { commonProps } from "../../types/questionFormInterface";

const Solution = ({ setData, setter }: commonProps) => {
  const [jsSolution, setJsSolution] = useState("");
  const [pySolution, setPySolution] = useState("");
  const [javaSolution, setJavaSolution] = useState("");

  const jsRef = useRef(null);
  const pyRef = useRef(null);
  const javaRef = useRef(null);

  const modules = {
    toolbar: [["code-block"]], // keep only code-block in toolbar
  };

  // 🔥 enable code-block by default when editor mounts
  useEffect(() => {
    if (jsRef.current) jsRef.current.getEditor().format("code-block", true);
    if (pyRef.current) pyRef.current.getEditor().format("code-block", true);
    if (javaRef.current) javaRef.current.getEditor().format("code-block", true);
  }, []);

  const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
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
    setter("TestCases"); // go to next step after solution
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[700px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* JavaScript Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-yellow-400">
            JavaScript Solution
          </label>
          <ReactQuill
            ref={jsRef}
            theme="snow"
            className="dark-quill"
            value={jsSolution}
            onChange={setJsSolution}
            modules={modules}
          />
        </div>

        {/* Python Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-green-400">
            Python Solution
          </label>
          <ReactQuill
            ref={pyRef}
            theme="snow"
            className="dark-quill"
            value={pySolution}
            onChange={setPySolution}
            modules={modules}
          />
        </div>

        {/* Java Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-red-400">
            Java Solution
          </label>
          <ReactQuill
            ref={javaRef}
            theme="snow"
            className="dark-quill"
            value={javaSolution}
            onChange={setJavaSolution}
            modules={modules}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          onClick={() => setter("Test Case")}
          className="bg-blue-600 py-2 rounded-md font-semibold transition"
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default Solution;
