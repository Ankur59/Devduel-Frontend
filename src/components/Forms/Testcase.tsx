import { useState } from "react";
import { MdClose } from "react-icons/md";
import { FaRegPlusSquare } from "react-icons/fa";
import type { commonProps } from "../../types/questionFormInterface";

interface changeProp {
  value: string;
  id: number;
  key: "input" | "output";
  setter: React.Dispatch<React.SetStateAction<TestCase[]>>;
}

interface removeProps {
  id: number;
  setter: React.Dispatch<React.SetStateAction<TestCase[]>>;
}

interface TestCase {
  id: number;
  input: string;
  output: string;
}

const Testcase = ({ setData, setter }: commonProps) => {
  const [publicTest, setPublicTest] = useState<TestCase[]>([
    {
      id: Date.now(),
      input: "",
      output: "",
    },
  ]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setData((prev) => ({
      ...prev,
      publicTestCase: [...publicTest],
      privateTestCase: [...privateTest],
    }));
    setter("Tags");
  };

  const handleChange = ({ value, id, key, setter }: changeProp) => {
    setter((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    );
  };

  const handleRemove = ({ id, setter }: removeProps) => {
    setter((prev) =>
      prev.length > 1 ? prev.filter((obj) => obj.id !== id) : prev
    );
  };

  const [privateTest, setPrivateTest] = useState<TestCase[]>([
    {
      id: Date.now(),
      input: "",
      output: "",
    },
  ]);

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
              placeholder="Expected Input"
              value={item.input}
              required={true}
              onChange={(e) =>
                handleChange({
                  value: e.target.value,
                  id: item.id,
                  key: "input",
                  setter: setPublicTest,
                })
              }
            />
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder="Expected Output"
              value={item.output}
              required={true}
              onChange={(e) => {
                handleChange({
                  value: e.target.value,
                  id: item.id,
                  key: "output",
                  setter: setPublicTest,
                });
              }}
            />

            <div
              className="bg-red-500 border border-white rounded-2xl hover:cursor-pointer"
              onClick={() =>
                handleRemove({ id: item.id, setter: setPublicTest })
              }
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
                id: Date.now(),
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
              placeholder="Expected Input"
              value={item.input}
              required={true}
              onChange={(e) =>
                handleChange({
                  value: e.target.value,
                  id: item.id,
                  key: "input",
                  setter: setPrivateTest,
                })
              }
            />
            <input
              className="border-1 rounded-2xl px-5 py-2 border-white focus:ring-0 outline-0"
              placeholder="Expected Output"
              value={item.output}
              required={true}
              onChange={(e) => {
                handleChange({
                  value: e.target.value,
                  id: item.id,
                  key: "output",
                  setter: setPrivateTest,
                });
              }}
            />

            <div
              className="bg-red-500 border border-white rounded-2xl hover:cursor-pointer"
              onClick={() =>
                handleRemove({ id: item.id, setter: setPrivateTest })
              }
            >
              <MdClose />
            </div>
          </div>
        ))}
        <div
          className="px-2 py-3 bg-[#8787886d] border-[#373737] border rounded-2xl flex items-center justify-center "
          onClick={() =>
            setPublicTest([
              ...privateTest,
              {
                id: Date.now(),
                input: "Write Sample Input",
                output: "Write Sample Output",
              },
            ])
          }
        >
          <FaRegPlusSquare size={20} />
        </div>
        <button
          type="submit"
          className="bg-green-600 py-2 rounded-md font-semibold transition"
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default Testcase;
