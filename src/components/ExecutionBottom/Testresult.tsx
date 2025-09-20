export default function Testresult({ result, currentCase, setCurrentCase }) {
  console.log("result", result);
  return (
    <div className="bg-[#262626] text-white p-4 rounded-md flex gap-5 flex-col">
      {/* Message if no result */}
      {result.length === 0 && (
        <p className="h-full w-full flex items-center">You must run your code first</p>
      )}
      {result.length != 0 && (
        <>
          {/* Buttons for test cases */}
          <div className="flex gap-2 mb-4">
            {result.map((test, idx) => (
              <button
                key={test.id}
                onClick={() => setCurrentCase(idx)}
                className={`px-3 py-1 rounded ${
                  currentCase === idx
                    ? "bg-[#444444]"
                    : "bg-[#262626] hover:bg-[#444444]"
                }`}
              >
                Case {idx + 1}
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
