import React from "react";

const Content = ({ data }) => {
  return (
    <div className="px-3 py-3 bg-[#1d1d1d] rounded-2xl font-bold flex flex-col items-center">
      <div>Rating Points Earned</div>
      <div className="text-3xl">{data}</div>
    </div>
  );
};

export default Content;
