import type { finalData } from "@/types/questionFormInterface";
import type { SetStateAction } from "react";
import type React from "react";

interface testCaseProps {
  currentCase: number;
  setCurrentCase: React.Dispatch<SetStateAction<number>>;
  publicTestCase: finalData["publicTestCase"];
}

export default function TestCases({
  publicTestCase,
  currentCase,
  setCurrentCase,
}: testCaseProps) {
  return (
    <div className="bg-[#262626] text-white p-4 rounded-md">
      <div className="flex gap-2 mb-4">
        {publicTestCase.map((test, idx) => (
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

      <div className="space-y-3">
        {publicTestCase.map((cases, idx) =>
          idx === currentCase
            ? cases.params.map((item, idx) => (
                <>
                  <p className="text-sm text-gray-400" key={idx}>
                    {item.param} =
                  </p>
                  <div className="bg-[#3C3C3C] p-2 rounded hover:border hover:border-blue-500">
                    {(() => {
                      let parsedValue;
                      try {
                        parsedValue = JSON.parse(item.value);
                      } catch {
                        parsedValue = item.value || "not found";
                      }

                      if (Array.isArray(parsedValue)) {
                        return item.value;
                      } else if (
                        typeof parsedValue === "object" &&
                        parsedValue !== null
                      ) {
                        return item.value;
                      } else {
                        return parsedValue;
                      }
                    })()}
                  </div>
                </>
              ))
            : null
        )}

        {/* <div>
          <p className="text-sm text-gray-400">target =</p>
          <div className="bg-gray-800 p-2 rounded">
            {publicTestCase[currentCase]?.output}
          </div>
        </div> */}
      </div>
    </div>
  );
}
//   <div key={index}>
//   <p className="text-sm text-gray-400">{paramKey} =</p>
//   <div className="bg-[#3C3C3C] p-2 rounded">
//     {publicTestCase[currentCase]?.input}
//   </div>
// // </div>
