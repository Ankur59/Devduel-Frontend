import { useFormik } from "formik";
import type { commonPropsWithKey } from "./Basic";
import { metaDataSchema } from "./validation/MetaData";
import type { params } from "@/types/questionFormInterface";
import { MdEditSquare } from "react-icons/md";

interface metaData {
  functionName: string;
  params: params[];
  executionTime: number;
}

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

const MetaData = <T extends metaData>({
  setData,
  setter,
  setKey,
  data,
}: commonPropsWithKey<T>) => {
  const { values, handleChange, handleSubmit, setFieldValue, touched, errors } =
    useFormik({
      initialValues: {
        functionName: data.functionName || "",
        params: data.params || [{ name: "", type: "number" }],
        executionTime: data.executionTime || 5,
      },
      validationSchema: metaDataSchema,
      onSubmit: () => {
        console.log(values.params);
        setData((prev) => ({
          ...prev,
          functionName: values.functionName,
          params: values.params,
          executionTime: values.executionTime,
        }));

        setter("Public Testcase");
        setKey(4);
      },
    });

  const handleAddParam = () => {
    setFieldValue("params", [...values.params, { name: "", type: "number" }]);
  };

  const handleRemoveParam = (index: number) => {
    setFieldValue(
      "params",
      values.params.filter((_, i) => i !== index)
    );
  };

  const handlePrevious = (stepName: string, keyName: number) => {
    setter(stepName);
    setKey(keyName);
  };
  const handleParamChange = (
    index: number,
    field: "name" | "type",
    value: string
  ) => {
    const updatedParams = [...values.params];
    updatedParams[index][field] = value;
    setFieldValue("params", updatedParams);
  };

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[500px] border border-[#676666] rounded-2xl min-w-fit px-6 py-8 bg-[#282828] text-white"
      >
        {/* Function Name */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Function Name</label>
          <input
            type="text"
            name="functionName"
            value={values.functionName}
            onChange={handleChange}
            className="p-2 rounded-md border border-[#676666] bg-transparent text-white outline-none focus:border-blue-500"
            placeholder="Enter function name"
          />
          {touched.functionName && errors.functionName && (
            <p className="text-sm text-red-600">{errors.functionName}</p>
          )}
        </div>

        {/* Parameters */}
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold">Parameters</label>
            <button
              type="button"
              onClick={handleAddParam}
              className=" border bg-[#383738] border-dashed border-white text-white px-3 py-1 rounded-md text-sm transition hover:bg-gray-600"
            >
              Add Parameter
            </button>
          </div>

          {values.params.map((param, index) => (
            <div key={index}>
              <div className="flex gap-2 items-end">
                <div className="flex-1 flex flex-col gap-2">
                  <label className="text-xs text-gray-400">
                    Parameter Name
                  </label>
                  <input
                    type="text"
                    value={param.name}
                    onChange={(e) =>
                      handleParamChange(index, "name", e.target.value)
                    }
                    placeholder={`p${index + 1}`}
                    className="p-2 rounded-md border border-[#676666] bg-transparent text-white outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex-1  flex flex-col gap-2">
                  <label className="text-xs text-gray-400">Data Type</label>
                  <select
                    value={param.type}
                    onChange={(e) =>
                      handleParamChange(index, "type", e.target.value)
                    }
                    className="p-2 rounded-md border border-[#676666] bg-transparent text-white outline-none focus:border-blue-500"
                  >
                    {dataTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#282828]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {index !== 0 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveParam(index)}
                    className="bg-red-600 text-white px-3 py-2 rounded-md text-sm transition hover:bg-red-700 h-fit"
                  >
                    Remove
                  </button>
                )}
              </div>
              {touched.params?.[index]?.name &&
                typeof errors.params?.[index] !== "string" &&
                errors.params?.[index]?.name && (
                  <p className="text-sm text-red-600">
                    {errors.params?.[index]?.name}
                  </p>
                )}
            </div>
          ))}
        </div>

        {/* Execution Time */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold">Execution Time (ms)</label>
          <input
            type="number"
            name="executionTime"
            value={values.executionTime}
            onChange={handleChange}
            className="p-2 rounded-md border border-[#676666] bg-transparent text-white outline-none focus:border-blue-500"
          />
          {touched.executionTime && errors.executionTime && (
            <p className="text-sm text-red-600">{errors.executionTime}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-green-600 py-2 rounded-md font-semibold transition hover:bg-green-700"
        >
          Next
        </button>

        <button
          className="bg-blue-600 py-2 cursor-pointer rounded-md font-semibold flex  items-center gap-2 justify-center transition"
          onClick={() => handlePrevious("Solution", 2)}
        >
          <span>
            <MdEditSquare />
          </span>
          <span>Previous</span>
        </button>
      </form>
    </div>
  );
};

export default MetaData;
