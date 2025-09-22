import React from "react";

const Result = ({ data }) => {
  console.log("coming", data);
  return (
    <div className="h-full w-full min-w-2.5 justify-center bg-[#262626]  px-10 overflow-y-scroll overflow-x-hidden py-[15px]">
      {Array.isArray(data.output) && !data.output && (
        <p className="h-full w-full flex items-center justify-center">
          You haven't submitted anything yet.
        </p>
      )}

      {!Array.isArray(data.output) && (
        <div className="w-[99%] px-2 py-3 rounded-2xl text-red-600 bg-[#362B2A]">
          {data}
        </div>
      )}

      {Array.isArray(data.output) &&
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
              {item.input.params.map((item, idx) => (
                <div className="w-[80%] py-2 flex flex-col gap-2 bg-[#353535] rounded-xl">
                  <div className="pl-3 text-[12px] text-[#b5b1b1]">
                    {item.param}
                  </div>
                  <div className="pl-3 text-[12px]">
                    {(() => {
                      const parsedValue = JSON.parse(item.value);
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
                </div>
              ))}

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

      {Array.isArray(data.output) && data.output[0]?.success === true && (
        <div>success</div>
      )}
    </div>
  );
};

export default Result;
