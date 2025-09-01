import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import type { commonProps } from "../../types/questionFormInterface";

const Template = ({ setData, setter }: commonProps) => {
  const [jsCode, setJsCode] = useState("");
  const [pyCode, setPyCode] = useState("");
  const [javaCode, setJavaCode] = useState("");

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      codeTemplates: {
        javascript: jsCode,
        python: pyCode,
        java: javaCode,
      },
    }));
    console.log("jsCode");
    setter("Solution");
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[700px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* JavaScript Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-yellow-400">
            JavaScript
          </label>
          <ReactQuill
            ref={jsRef}
            theme="snow"
            className="dark-quill"
            value={jsCode}
            onChange={setJsCode}
            modules={modules}
          />
        </div>

        {/* Python Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-green-400">Python</label>
          <ReactQuill
            ref={pyRef}
            theme="snow"
            className="dark-quill"
            value={pyCode}
            onChange={setPyCode}
            modules={modules}
          />
        </div>

        {/* Java Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-red-400">Java</label>
          <ReactQuill
            ref={javaRef}
            theme="snow"
            className="dark-quill"
            value={javaCode}
            onChange={setJavaCode}
            modules={modules}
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
