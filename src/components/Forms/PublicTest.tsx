import React, { useEffect, useState, type SetStateAction } from "react";
import { MdClose } from "react-icons/md";
import { FaRegPlusSquare } from "react-icons/fa";
import type { finalData } from "../../types/questionFormInterface";
import { useFormik } from "formik";
import { publicTestCaseSchema } from "./validation/Public";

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

  // const functionGetPublicCases = () => {
  //   setPublicTestCase((prev) => [
  //     ...prev,
  //     {
  //       id: Date.now(),
  //       params: params.map((item) => ({
  //         id: Date.now() + Math.random(),
  //         param: item.name,
  //         type: item.type,
  //         value: "",
  //       })),
  //       output: "",
  //     },
  //   ]);
  // };

  const handleNewCase = () => {
    setFieldValue("publicTestCase", [
      ...values.publicTestCase,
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
  // const handleParamChange = (
  //   testCaseId: number,
  //   paramId: number,
  //   newValue: string
  // ) => {
  //   setPublicTestCase((prev) =>
  //     prev.map((testCase) =>
  //       testCase.id === testCaseId
  //         ? {
  //             ...testCase,
  //             params: testCase.params.map((field) =>
  //               field.id === paramId ? { ...field, value: newValue } : field
  //             ),
  //           }
  //         : testCase
  //     )
  //   );
  // };

  const handleParamChange = (
    testCaseId: number,
    paramId: number,
    newValue: string
  ) => {
    setFieldValue(
      "publicTestCase",
      values.publicTestCase.map((item) =>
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

  // const handleOutputChange = (testCaseId: number, newValue: string) => {
  //   setPublicTestCase((prev) =>
  //     prev.map((testCase) =>
  //       testCase.id === testCaseId
  //         ? { ...testCase, output: newValue }
  //         : testCase
  //     )
  //   );
  // };

  const handleOutputChange = (testCaseId: number, newValue: string) => {
    setFieldValue(
      "publicTestCase",
      values.publicTestCase.map((item) =>
        item.id === testCaseId ? { ...item, output: newValue } : item
      )
    );
  };
  // const handleDeleteTestCase = (testCaseId: number) => {
  //   setPublicTestCase((prev) =>
  //     prev.filter((testCase) => testCase.id !== testCaseId)
  //   );
  // };

  const handleDeleteTestCase = (testCaseId: number) => {
    setFieldValue(
      "publicTestCase",
      values.publicTestCase.filter((item) => item.id !== testCaseId)
    );
  };

  // const handleSubmit = () => {
  //   setData((prev) => ({
  //     ...prev,
  //     publicTestCase: publicTestCase,
  //   }));
  //   setter("Private Testcase");
  //   setKey(5);
  // };

  const { values, setFieldValue, handleSubmit, touched, handleBlur, errors } =
    useFormik({
      initialValues: {
        publicTestCase: [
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
      validationSchema: publicTestCaseSchema,
      onSubmit: (values) => {
        console.log(values);
        setData((prev) => ({
          ...prev,
          publicTestCase: values.publicTestCase,
        }));
        setter("Private Testcase");
        setKey(5);
      },
    });

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3  border border-[#373737] rounded-2xl min-w-fit px-6 py-8 bg-[#282828] text-white"
    >
      <button
        onClick={handleNewCase}
        type="button"
        className="mb-6 px-4 py-2  border border-dashed border-white text-white cursor-pointer  bg-[#383738] rounded-lg  flex transition-colors duration-200 max-w-max items-center space-x-2"
      >
        <FaRegPlusSquare className="text-lg" />
        <span>Add Test Case</span>
      </button>

      {values.publicTestCase.map((testCase, idx) => (
        <div
          key={testCase.id}
          className="relative mb-2 p-4 flex flex-col max-w-max border border-[#676666]  rounded-lg shadow-sm bg-[#282828]"
        >
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-semibold text-gray-200">
              Test Case #{idx + 1}
            </h4>
            {idx !== 0 && (
              <button
                onClick={() => handleDeleteTestCase(testCase.id)}
                type="button"
                className="p-1 text-red-500 transition-colors duration-200"
              >
                <MdClose className="text-xl" />
              </button>
            )}
          </div>

          <div className="flex gap-5">
            {testCase.params.map((field, id) => (
              <div key={field.id} className="flex flex-col ">
                {/*  */}
                {/*  */}
                <label className="text-sm font-medium text-gray-200 mb-1">
                  {field.param} (
                  <span className="text-white">Type: {field.type}</span>)
                </label>
                <input
                  id="params"
                  type="text"
                  value={field.value}
                  onChange={(e) =>
                    handleParamChange(testCase.id, field.id, e.target.value)
                  }
                  placeholder={`p${idx + 1}`}
                  onBlur={handleBlur}
                  className="w-full px-3 py-2 border border-[#676666] rounded-lg focus:outline-none transition-shadow duration-200"
                />
                {touched.publicTestCase?.[idx]?.params?.[id] &&
                  typeof errors?.publicTestCase?.[idx] !== "string" &&
                  errors?.publicTestCase?.[idx]?.params?.[id] && (
                    <p className="text-red-400 text-sm mt-1 ml-1">
                      This field is required
                    </p>
                  )}
                {}
              </div>
            ))}

            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-200 mb-1">
                Expected Output
              </label>
              <input
                id="output"
                type="text"
                value={testCase.output}
                placeholder="Expected"
                onBlur={handleBlur}
                onChange={(e) =>
                  handleOutputChange(testCase.id, e.target.value)
                }
                className="w-full px-3 py-2 border border-[#676666] rounded-lg focus:outline-none transition-shadow duration-200"
              />
              {touched.publicTestCase?.[idx]?.output &&
                typeof errors?.publicTestCase?.[idx] !== "string" &&
                errors.publicTestCase?.[idx]?.output && (
                  <p className="text-red-400 text-sm mt-1 ml-1">
                    This field is required
                  </p>
                )}
            </div>
          </div>
        </div>
      ))}
      <button
        type="submit"
        className="bg-green-600 py-2 rounded-md font-semibold transition hover:bg-green-700"
        // onClick={() => {
        //   console.log(errors);
        // }}
      >
        Next
      </button>
    </form>
  );
};

export default PublicTest;
