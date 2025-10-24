import type { finalExec } from "../ComponentA";
import { CgSmartphoneChip } from "react-icons/cg";

interface feedback {
  efficiency: string;
  readability: string;
  bestPractices: string;
  overall: string;
}

interface ResultProps {
  data: finalExec | string;
  feedback: feedback;
}
const Result = ({ data, feedback }: ResultProps) => {
  // console.log("coming", data);
  return (
    <div className="h-full w-full min-w-2.5 justify-center bg-[#262626]  px-10 pb-10 overflow-y-scroll overflow-x-hidden ">
      {/* default case when no submissions */}
      {typeof data != "string" && data.output.length === 0 && (
        <p className="h-full w-full flex items-center justify-center">
          You haven't submitted anything yet.
        </p>
      )}

      {/* for runtime errors */}
      {typeof data === "string" && (
        <div className="w-[99%] px-2 py-3 rounded-2xl text-red-600 bg-[#362B2A]">
          {data}
        </div>
      )}

      {/* this is for when the output don't match */}
      {typeof data != "string" &&
        Array.isArray(data.output) &&
        data.output[0]?.success === false &&
        data.output.map((item, idx) => (
          <>
            <div
              key={idx}
              className="w-[99%] max-h-fit  pt-5 mb-3 flex rounded-lg gap-2 items-center"
            >
              <div className="text-[#F8615C] font-semibold">Wrong Answer</div>
              <div className="text-[12px] text-medium text-[#b5b1b1]">
                {item.passed}/{item.total} Test cases passed
              </div>
            </div>
            <div className="w-[99%] max-h-fit  pt-5 mb-2 flex rounded-lg items-center text-[12px] text-medium text-[#b5b1b1]">
              Input
            </div>
            <div className="flex flex-col gap-2">
              {/* {item.input.map((inp) => */}
              {item.input.params.map((param, idx2) => (
                <div
                  key={idx2}
                  className="w-[80%] py-2 flex flex-col gap-2 bg-[#353535] rounded-xl"
                >
                  <div className="pl-3 text-[12px] text-[#b5b1b1]">
                    {param.param}
                  </div>
                  <div className="pl-3 text-[12px]">
                    {(() => {
                      const parsedValue = JSON.parse(param.value);
                      if (Array.isArray(parsedValue)) {
                        return param.value;
                      } else if (
                        typeof parsedValue === "object" &&
                        parsedValue !== null
                      ) {
                        return param.value;
                      } else {
                        return parsedValue;
                      }
                    })()}
                  </div>
                </div>
              ))}
              {/* )} */}
              <div className="w-[99%] max-h-fit  flex rounded-lg items-center text-[12px] text-medium text-[#b5b1b1]">
                Output
              </div>
              <div className="w-[80%] py-2 flex flex-col  bg-[#353535] rounded-xl">
                <div className="pl-3 text-[12px] ">{item.got}</div>
              </div>

              <div className="w-[99%] max-h-fit   flex rounded-lg items-center text-[12px] text-medium text-[#b5b1b1]">
                Expected
              </div>
              <div className="w-[80%] py-2 flex flex-col gap-2 bg-[#353535] rounded-xl">
                <div className="pl-3 text-[12px] ">{item.expected}</div>
              </div>
            </div>
          </>
        ))}

      {/* this is for when the code is correct and all cases are passed */}
      {typeof data != "string" &&
        Array.isArray(data.output) &&
        data.output[0]?.success === true && (
          <div className="h-full w-full  px-2 py-5 flex flex-col gap-5 pb-10 overflow-y-scroll">
            <div className="font-bold text-green-500 text-xl">
              Successfully passed all testcases
            </div>
            <div className="flex items-center gap-2">
              <div>
                <CgSmartphoneChip size={25} color="yellow" />
              </div>
              <div>Thoughts of AI on your code</div>
            </div>
            <div className="flex gap-2 flex-col ">
              <div className="px-3 py-1 rounded-xl bg-[#333333] w-fit h-fit">
                Efficiency
              </div>
              <div>{feedback.efficiency}</div>
            </div>
            <div className="flex gap-2 flex-col">
              <div className="px-3 py-1 rounded-xl bg-[#333333] w-fit h-fit">
                Readiblity
              </div>
              <div>{feedback.readability}</div>
            </div>
            <div className="flex gap-2 flex-col">
              <div className="px-3 py-1 rounded-xl bg-[#333333] w-fit h-fit">
                Best Practices
              </div>
              <div>{feedback.bestPractices}</div>
            </div>
            <div className="flex gap-2 flex-col">
              <div className="px-3 py-1 rounded-xl bg-[#333333] w-fit h-fit">
                Overall
              </div>
              <div>{feedback.overall}</div>
            </div>
          </div>
        )}
    </div>
  );
};

export type { feedback };
export default Result;
