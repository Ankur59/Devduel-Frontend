import React, { useState } from "react";
import type { commonProps } from "../../types/questionFormInterface";

const MetaData = ({ setData, setter }: commonProps) => {
  const [functionName, setFunctionName] = useState("");
  const [params, setParams] = useState("");
  const [executionTime, setExecutionTime] = useState<number | "">("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      functionName: functionName,
      params: params.split(",").map((p) => p.trim()), // store as array
      executionTime: executionTime,
    }));
    setter("Preview"); // go to next step
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[500px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* Function Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Function Name</label>
          <input
            type="text"
            placeholder="Enter function name"
            value={functionName}
            onChange={(e) => setFunctionName(e.target.value)}
            className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
          />
        </div>

        {/* Parameters */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">
            Parameters (comma separated)
          </label>
          <input
            type="text"
            placeholder="e.g. arr, target"
            value={params}
            onChange={(e) => setParams(e.target.value)}
            className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
          />
        </div>

        {/* Execution Time */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Execution Time (ms)</label>
          <input
            type="number"
            placeholder="Enter time in milliseconds"
            value={executionTime}
            onChange={(e) =>
              setExecutionTime(
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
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

export default MetaData;
