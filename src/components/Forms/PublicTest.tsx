import React, { useEffect, useState, type SetStateAction } from "react";
import { MdClose } from "react-icons/md";
import { FaRegPlusSquare } from "react-icons/fa";
import type { finalData } from "../../types/questionFormInterface";

interface paramProps {
  name: string;
  type: string;
}

interface TestCaseProps {
  setData: React.Dispatch<React.SetStateAction<finalData>>;
  setter: React.Dispatch<SetStateAction<string>>;
  params: paramProps[];
}

interface ParamField {
  id: number;
  param: string;
  type: string;
  value: string;
}

interface TestCase {
  id: number;
  params: ParamField[];
  output: string;
}

export type testCasePropsWithKeys = TestCaseProps & {
  setKey: React.Dispatch<SetStateAction<number>>;
};
const PublicTest = ({
  setData,
  setter,
  params,
  setKey,
}: testCasePropsWithKeys) => {
  const [publicTestCase, setPublicTestCase] = useState<TestCase[]>([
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

  useEffect(() => {
    console.log(publicTestCase);
  }, [publicTestCase]);

  const functionGetPublicCases = () => {
    setPublicTestCase((prev) => [
      ...prev,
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
    setPublicTestCase((prev) =>
      prev.map((testCase) =>
        testCase.id === testCaseId
          ? {
              ...testCase,
              params: testCase.params.map((field) =>
                field.id === paramId ? { ...field, value: newValue } : field
              ),
            }
          : testCase
      )
    );
  };

  const handleOutputChange = (testCaseId: number, newValue: string) => {
    setPublicTestCase((prev) =>
      prev.map((testCase) =>
        testCase.id === testCaseId
          ? { ...testCase, output: newValue }
          : testCase
      )
    );
  };

  const handleDeleteTestCase = (testCaseId: number) => {
    setPublicTestCase((prev) =>
      prev.filter((testCase) => testCase.id !== testCaseId)
    );
  };
  const handleSubmit = () => {
    setData((prev) => ({
      ...prev,
      publicTestCase: publicTestCase,
    }));
    setter("Private Testcase");
    setKey(5);
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 w-[500px] border border-[#373737] rounded-2xl min-w-fit px-6 py-8 bg-[#282828] text-white"
    >
      <button
        onClick={functionGetPublicCases}
        type="button"
        className="mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
      >
        <FaRegPlusSquare className="text-lg" />
        <span>Add Test Case</span>
      </button>

      {publicTestCase.map((testCase, idx) => (
        <div
          key={testCase.id}
          className="relative mb-6 p-6 border-2 border-[#5d5d5d]  rounded-lg shadow-sm bg-[#282828]"
        >
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold text-gray-200">
              Test Case #{idx + 1}
            </h4>
            {idx !== 0 && (
              <button
                onClick={() => handleDeleteTestCase(testCase.id)}
                type="button"
                className="p-1 text-gray-500 hover:text-red-500 transition-colors duration-200"
              >
                <MdClose className="text-xl" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testCase.params.map((field) => (
              <div key={field.id} className="flex flex-col">
                <label className="text-sm font-medium text-gray-200 mb-1">
                  {field.param} (
                  <span className="text-blue-500">{field.type}</span>)
                </label>
                <input
                  type="text"
                  value={field.value}
                  onChange={(e) =>
                    handleParamChange(testCase.id, field.id, e.target.value)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
                />
              </div>
            ))}

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-200 mb-1">
                Output
              </label>
              <input
                type="text"
                value={testCase.output}
                onChange={(e) =>
                  handleOutputChange(testCase.id, e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-200"
              />
            </div>
          </div>
        </div>
      ))}
      <button
        type="submit"
        className="bg-green-600 py-2 rounded-md font-semibold transition hover:bg-green-700"
      >
        Next
      </button>
    </form>
  );
};

export default PublicTest;
