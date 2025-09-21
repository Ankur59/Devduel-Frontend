import React from "react";

const Result = ({ data }) => {
  return (
    <div className="h-[90%] w-full flex justify-center bg-[#222323] text-white px-[1px] overflow-y-scroll overflow-x-hidden py-[15px]">
      {Array.isArray(data) && data.length === 0 && (
        <p className="h-full w-full flex items-center justify-center">
          Click on Submit Button!!
        </p>
      )}

      {!Array.isArray(data) && (
        <div className="w-[99%] px-2 py-3 rounded-2xl text-red-600 bg-[#362B2A]">
          {data}
        </div>
      )}
    </div>
  );
};

export default Result;
