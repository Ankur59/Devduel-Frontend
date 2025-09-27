import type { finalData } from "@/types/questionFormInterface";
import { useState, type SetStateAction } from "react";
interface metaDataProps {
  setData: React.Dispatch<SetStateAction<finalData>>;
  setter: React.Dispatch<SetStateAction<string>>;
}
const MetaData = ({ setData, setter }: metaDataProps) => {
  const [functionName, setFunctionName] = useState("");
  const [paramTypes, setParamTypes] = useState([{ name: "", type: "number" }]);
  const [executionTime, setExecutionTime] = useState(5);

  const dataTypes = [
    "number",
    "string",
    "boolean",
    "Array<number>",
    "Array<string>",
    "Array<Array<number>>",
    "ListNode",
    "TreeNode",
  ];
  const handleParamChange = ({
    index,
    field,
    value,
  }: {
    index: number;
    field: "name" | "type";
    value: string;
  }) => {
    const newParamTypes = [...paramTypes];
    newParamTypes[index][field] = value;
    setParamTypes(newParamTypes);
  };

  const handleAddParam = () => {
    setParamTypes([...paramTypes, { name: "", type: "number" }]);
  };

  const handleRemoveParam = (index: number) => {
    const newParamTypes = paramTypes.filter((_, i) => i !== index);
    setParamTypes(newParamTypes);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      functionName: functionName,
      params: paramTypes,
      executionTime: executionTime,
    }));
    setter("Public Testcase");
    console.log(paramTypes);
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[500px] border border-[#373737] rounded-2xl min-w-fit px-6 py-8 bg-[#282828] text-white"
      >
        {/* Function Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Function Name</label>
          <input
            type="text"
            placeholder="Enter function name"
            value={functionName}
            onChange={(e) => setFunctionName(e.target.value)}
            required
            className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
          />
        </div>

        {/* Parameters Section */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold">Parameters</label>
            <button
              type="button"
              onClick={handleAddParam}
              className="bg-gray-500 text-white px-3 py-1 rounded-md text-sm transition hover:bg-gray-600"
            >
              Add Parameter
            </button>
          </div>
          {paramTypes.map((param, index) => (
            <div key={index} className="flex gap-2 items-end">
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-xs text-gray-400">Parameter Name</label>
                <input
                  type="text"
                  placeholder={`p${index + 1}`}
                  value={param.name}
                  onChange={(e) =>
                    handleParamChange({
                      index,
                      field: "name",
                      value: e.target.value,
                    })
                  }
                  required
                  className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-xs text-gray-400">Data Type</label>
                <select
                  value={param.type}
                  onChange={(e) =>
                    handleParamChange({
                      index,
                      field: "type",
                      value: e.target.value,
                    })
                  }
                  className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
                >
                  {dataTypes.map((typeOption) => (
                    <option
                      key={typeOption}
                      value={typeOption}
                      className="bg-[#282828]"
                    >
                      {typeOption}
                    </option>
                  ))}
                </select>
              </div>
              {index != 0 && (
                <button
                  type="button"
                  onClick={() => handleRemoveParam(index)}
                  className="bg-red-600 text-white px-3 py-2 rounded-md text-sm transition hover:bg-red-700 h-fit"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Execution Time */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Execution Time (ms)</label>
          <input
            type="number"
            placeholder="Enter time in milliseconds"
            value={executionTime}
            onChange={(e) => setExecutionTime(Number(e.target.value))}
            required
            className="p-2 rounded-md border border-[#373737] bg-transparent text-white outline-none focus:border-blue-500"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-600 py-2 rounded-md font-semibold transition hover:bg-green-700"
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default MetaData;
