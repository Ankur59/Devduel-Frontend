import { MdClose, MdEditSquare } from "react-icons/md";
import { FaRegPlusSquare } from "react-icons/fa";
import { useFormik } from "formik";
import type { testCasePropsWithKeys } from "./PublicTest";
import { privateTestCaseSchema } from "./validation/Private";

const PrivateTest = ({
  setData,
  setter,
  params,
  setKey,
  data,
}: testCasePropsWithKeys) => {
  const handleNewCase = () => {
    setFieldValue("privateTestCase", [
      ...values.privateTestCase,
      {
        id: Date.now(),
        params: params.map((item) => ({
          id: Date.now() + Math.random(),
          param: item.name,
          type: item.type,
          value: "",
        })),
        output: "",
      },
    ]);
  };

  const handleParamChange = (
    testCaseId: number,
    paramId: number,
    newValue: string
  ) => {
    setFieldValue(
      "privateTestCase",
      values.privateTestCase.map((item) =>
        item.id === testCaseId
          ? {
              ...item,
              params: item.params.map((field) =>
                field.id === paramId ? { ...field, value: newValue } : field
              ),
            }
          : item
      )
    );
  };

  const handleOutputChange = (testCaseId: number, newValue: string) => {
    setFieldValue(
      "privateTestCase",
      values.privateTestCase.map((item) =>
        item.id === testCaseId ? { ...item, output: newValue } : item
      )
    );
  };

  const handleDeleteTestCase = (testCaseId: number) => {
    setFieldValue(
      "privateTestCase",
      values.privateTestCase.filter((item) => item.id !== testCaseId)
    );
  };

  const { values, setFieldValue, handleSubmit, touched, errors, handleBlur } =
    useFormik({
      initialValues: {
        privateTestCase:
          data.length > 0
            ? data
            : [
                {
                  id: Date.now(),
                  params: params.map((item) => ({
                    id: Date.now() + Math.random(),
                    param: item.name,
                    type: item.type,
                    value: "",
                  })),
                  output: "",
                },
              ],
      },
      validationSchema: privateTestCaseSchema,
      onSubmit: (values) => {
        setData((prev) => ({
          ...prev,
          privateTestCase: values.privateTestCase,
        }));
        setter("Tags");
        setKey(6);
      },
    });
  const handlePrevious = (stepName: string, keyName: number) => {
    setter(stepName);
    setKey(keyName);
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 border border-[#373737] rounded-2xl min-w-fit px-6 py-8 bg-[#282828] text-white"
    >
      <button
        onClick={handleNewCase}
        type="button"
        className="mb-6 px-4 py-2 border border-dashed border-white bg-[#383738] rounded-lg flex items-center gap-2 max-w-max"
      >
        <FaRegPlusSquare />
        <span>Add Test Case</span>
      </button>

      {values.privateTestCase.map((testCase, idx) => (
        <div
          key={testCase.id}
          className="relative mb-2 p-4 flex flex-col border border-[#676666] rounded-lg bg-[#282828]"
        >
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold">Test Case #{idx + 1}</h4>

            {idx !== 0 && (
              <button
                type="button"
                onClick={() => handleDeleteTestCase(testCase.id)}
                className="text-red-500"
              >
                <MdClose className="text-xl" />
              </button>
            )}
          </div>

          <div className="flex gap-5">
            {testCase.params.map((field, id) => (
              <div key={field.id} className="flex flex-col">
                <label className="text-sm mb-1">
                  {field.param} (Type: {field.type})
                </label>

                <input
                  id="params"
                  value={field.value}
                  onChange={(e) =>
                    handleParamChange(testCase.id, field.id, e.target.value)
                  }
                  onBlur={handleBlur}
                  className="px-3 py-2 border border-[#676666] rounded-lg"
                />

                {touched.privateTestCase?.[idx]?.params?.[id] &&
                  typeof errors.privateTestCase?.[idx] !== "string" &&
                  errors.privateTestCase?.[idx]?.params?.[id] && (
                    <p className="text-red-400 text-sm mt-1">
                      This field is required
                    </p>
                  )}
              </div>
            ))}

            <div className="flex flex-col">
              <label className="text-sm mb-1">Expected Output</label>

              <input
                id="output"
                value={testCase.output}
                onChange={(e) =>
                  handleOutputChange(testCase.id, e.target.value)
                }
                onBlur={handleBlur}
                className="px-3 py-2 border border-[#676666] rounded-lg"
              />

              {touched.privateTestCase?.[idx]?.output &&
                typeof errors.privateTestCase?.[idx] !== "string" &&
                errors.privateTestCase?.[idx]?.output && (
                  <p className="text-red-400 text-sm mt-1">
                    This field is required
                  </p>
                )}
            </div>
          </div>
        </div>
      ))}

      <button
        type="submit"
        className="bg-green-600 py-2 rounded-md font-semibold hover:bg-green-700"
      >
        Next
      </button>
      <button
        className="bg-blue-600 py-2 cursor-pointer rounded-md font-semibold flex  items-center gap-2 justify-center transition"
        onClick={() => handlePrevious("Public Testcase", 4)}
      >
        <span>
          <MdEditSquare />
        </span>
        <span>Previous</span>
      </button>
    </form>
  );
};

export default PrivateTest;
