import React, { useState, type SetStateAction } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Dropdown } from "primereact/dropdown";
import type { commonProps } from "../../types/questionFormInterface";

export type commonPropsWithKey = commonProps & {
  setKey: React.Dispatch<SetStateAction<number>>;
};

const Basic = ({ setData, setter, setKey }: commonPropsWithKey) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState<string>("");

  const difficultyOptions = [
    { label: "Easy", value: "Easy" },
    { label: "Medium", value: "Medium" },
    { label: "Hard", value: "Hard" },
  ];

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike", "code"], // inline styles
      ["blockquote", "code-block"], // block elements
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],

      // 🔥 NEW ones
      [{ script: "sub" }, { script: "super" }], // subscript/superscript
      ["formula"], // math formulas (KaTeX required)

      ["clean"], // remove formatting
    ],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      title: title,
      description: description,
      difficulty: difficulty,
    }));
    setter("Code Template");
    setKey(1);
    // send to backend here
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[500px] border border-[#676666] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* Title */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Question Title</label>
          <input
            type="text"
            placeholder="Enter title"
            value={title}
            required={true}
            onChange={(e) => setTitle(e.target.value)}
            className="p-2 rounded-md border border-[#676666] bg-transparent text-white outline-none focus:border-blue-500"
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Description</label>
          <ReactQuill
            theme="snow"
            className="dark-quill"
            value={description}
            onChange={setDescription}
            modules={modules}
          />
        </div>

        {/* Difficulty */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Difficulty</label>
          <Dropdown
            value={difficulty}
            onChange={(e) => setDifficulty(e.value)}
            options={difficultyOptions}
            placeholder="Select Difficulty"
            className="gap-2 px-2 border border-[#676666] py-1 font-bold text-[#b5b5b5] hover:bg-[#333333] rounded-md"
            panelClassName="bg-[#2a2a2a] text-[#b5b5b5] px-2 font-bold border-b border-l border-r border-[#676666] rounded-md flex"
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

export default Basic;
