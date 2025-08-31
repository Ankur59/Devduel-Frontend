import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import { FaRegPlusSquare } from "react-icons/fa";

const Testcase = ({ setData, setter }) => {
  const handleSubmit = () => {
    console.log("HI");
  };

  const handleRemove = (id) => {
    if (publicTest.length > 1) {
      setPublicTest((prevTests) => prevTests.filter((obj) => obj.id !== id));
    }
  };

  const handleRemovePrivate = (id) => {
    if (privateTest.length > 1) {
      setPrivateTest((prevTests) => prevTests.filter((obj) => obj.id !== id));
    }
  };

  const [publicTest, setPublicTest] = useState([
    {
      id: 1,
      input: "Write Sample Input",
      output: "Write Expected Output",
    },
  ]);

  const [privateTest, setPrivateTest] = useState([
    {
      id: 1,
      input: "Write Sample Input",
      output: "Write Expected Output",
    },
  ]);

  useEffect(() => {
    console.log("Public:", publicTest);
    console.log("Private:", privateTest);
  }, [publicTest, privateTest]);

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 m-w-[500px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* Public Test Cases */}
        <label>Public Test Cases</label>
        {publicTest.map((item, idx) => (
          <div
            key={idx}
            className="px-5 py-2 flex gap-10 items-center justify-center"
          >
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder={item.input}
            />
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder={item.output}
            />
            <div
              className="bg-red-500 border border-white rounded-2xl hover:cursor-pointer"
              onClick={() => handleRemove(item.id)}
            >
              <MdClose />
            </div>
          </div>
        ))}
        <div
          className="px-2 py-3 bg-[#8787886d] border-[#373737] border rounded-2xl flex items-center justify-center "
          onClick={() =>
            setPublicTest([
              ...publicTest,
              {
                id: publicTest.length + 1,
                input: "Write Sample Input",
                output: "Write Sample Output",
              },
            ])
          }
        >
          <FaRegPlusSquare size={20} />
        </div>

        {/* Private Test Cases */}
        <label>Private Test Cases</label>
        {privateTest.map((item, idx) => (
          <div
            key={idx}
            className="px-5 py-2 flex gap-10 items-center justify-center"
          >
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder={item.input}
            />
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder={item.output}
            />
            <div
              className="bg-red-500 border border-white rounded-2xl hover:cursor-pointer"
              onClick={() => handleRemovePrivate(item.id)}
            >
              <MdClose />
            </div>
          </div>
        ))}
        <div
          className="px-2 py-3 bg-[#8787886d] border-[#373737] border rounded-2xl flex items-center justify-center "
          onClick={() =>
            setPrivateTest([
              ...privateTest,
              {
                id: privateTest.length + 1,
                input: "Write Sample Input",
                output: "Write Sample Output",
              },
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
