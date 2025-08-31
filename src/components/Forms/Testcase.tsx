import React, { useEffect, useState } from "react";
import { FaRegPlusSquare } from "react-icons/fa";

const Testcase = ({ setData, setter }) => {
  const handleSubmit = () => {
    console.log("HI");
  };

  const [publicTest, setPublicTest] = useState([
    {
      input: "Write Sample Input",
      output: "Write Expected Output",
    },
  ]);

  useEffect(() => {
    console.log(publicTest);
  }, [publicTest]);

  const privateTest = [
    {
      input: "Write Sample Input",
      output: "Write Expected Output",
    },
  ];

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 m-w-[500px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        <label>Public Test Cases</label>
        {publicTest.map((item, idx) => (
          <div key={idx} className="px-5 py-2 flex gap-10">
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder={item.input}
            />
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder={item.output}
            />
          </div>
        ))}
        <div
          className="px-2 py-3 bg-[#8787886d] border-[#373737] border rounded-2xl flex items-center justify-center "
          onClick={() =>
            setPublicTest([
              ...publicTest,
              { input: "dafsdfs", output: "adfsdf" },
            ])
          }
        >
          <FaRegPlusSquare size={20} />
        </div>
      </form>
    </div>
  );
};

export default Testcase;
