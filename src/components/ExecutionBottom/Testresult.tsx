import type { SetStateAction } from "react";

interface TestParam {
  id: string;
  param: string;
  type: string;
  value: string;
}

interface TestInput {
  _id: string;
  id: number;
  output: string;
  params: TestParam[];
}

interface TestResult {
  expected: string;
  got: string;
  status: "success" | "fail";
  input: TestInput;
  _id: string;
  id: number;
  output: string;
}

interface TestresultProps {
  result: TestResult[] | string;
  currentCase: number;
  setCurrentCase: React.Dispatch<SetStateAction<number>>;
}

export default function Testresult({
  result,
  currentCase,
  setCurrentCase,
}: TestresultProps) {
  console.log("result", result);
  return (
    <div className="bg-[#262626] text-white p-4 rounded-md flex gap-5 flex-col">
      {!Array.isArray(result) && (
        <div className="w-[99%] px-2 py-3 rounded-2xl text-red-600 bg-[#362B2A]">
          {result}
        </div>
      )}
      
      {/* Message if no result */}
      {result.length === 0 && (
        <p className="h-full w-full flex items-center">
          You must run your code first
        </p>
      )}
      {result.length != 0 && Array.isArray(result) && (
        <>
          <div className="text-left  mb-1">
            {result.some((test) => test.status === "fail") ? (
              <h2 className="text-red-500 text-xl font-light">Skill Issues</h2>
            ) : (
              <h2 className="text-green-500 text-xl font-bold">Accepted</h2>
            )}
          </div>
          {/* Buttons for test cases */}

          <div className="flex gap-2 mb-4">
            {result.map((test, idx) => (
              <button
                key={test.id}
                onClick={() => setCurrentCase(idx)}
                className={`relative flex items-center px-3 py-1 rounded ${
                  currentCase === idx
                    ? "bg-[#444444]"
                    : "bg-[#262626] hover:bg-[#444444]"
                }`}
              >
                <span
                  className={`mr-2 w-1 h-1 rounded-full ${
                    test.status === "success" ? "bg-green-500" : "bg-red-500"
                  }`}
                />
                Case {idx + 1}
                {/* Status dot */}
              </button>
            ))}
          </div>

          {/* Show details of current case */}
          <div className="space-y-3 gap-1 flex flex-col">
            <p className="text-sm text-gray-400">Input</p>
            {result.map((cases, idx) =>
              idx === currentCase ? (
                <div key={cases.id} className="space-y-3">
                  {cases.input.params.map((param, i) => {
                    const parsedValue = JSON.parse(param.value);
                    let displayValue;

                    if (
                      Array.isArray(parsedValue) ||
                      (parsedValue && typeof parsedValue === "object")
                    ) {
                      displayValue = param.value;
                    } else {
                      displayValue = parsedValue;
                    }

                    return (
                      <>
                        <p className="text-sm text-gray-400">{param.param} =</p>
                        <div
                          key={i}
                          className="bg-[#3C3C3C] p-2 rounded hover:border hover:border-blue-500"
                        >
                          {displayValue}
                        </div>
                      </>
                    );
                  })}
                </div>
              ) : null
            )}
          </div>

          {/* Expected */}
          <div className="space-y-3 gap-1 flex flex-col">
            <p className="text-sm text-gray-400">Expected</p>
            {result.map((cases, idx) =>
              idx === currentCase ? (
                <div key={idx} className="space-y-3">
                  <>
                    <div className="bg-[#3C3C3C] p-2 rounded hover:border hover:border-blue-500">
                      {cases.expected}
                    </div>
                  </>
                </div>
              ) : null
            )}
          </div>

          {/* Output */}
          <div className="space-y-3 gap-1 flex flex-col">
            <p className="text-sm text-gray-400">Output</p>
            {result.map((cases, idx) =>
              idx === currentCase ? (
                <div key={idx} className="space-y-3">
                  <>
                    <div className="bg-[#3C3C3C] p-2 rounded hover:border hover:border-blue-500">
                      {cases.got || "Empty"}
                    </div>
                  </>
                </div>
              ) : null
            )}
          </div>
        </>
      )}
    </div>
  );
}
