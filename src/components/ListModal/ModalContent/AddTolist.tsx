import "react-dropdown/style.css";
import Dropdown from "react-dropdown";
import { IoMdClose } from "react-icons/io";
import type React from "react";
import type { SetStateAction } from "react";

interface listProps {
  data: string[];
  onclose: () => void;
  setter: React.Dispatch<SetStateAction<string>>;
  handleSubmit: () => void;
  loading: boolean;
}

const AddTolist = ({
  data,
  onclose,
  setter,
  handleSubmit,
  loading,
}: listProps) => {
  return (
    <div className="px-3 w-100 py-3 bg-[#1A1A1A] rounded-xl border border-gray-500 gap-3 flex flex-col">
      <div className="w-full flex justify-end">
        <div className="cursor-pointer" onClick={onclose}>
          <IoMdClose />
        </div>
      </div>
      <div>
        <Dropdown
          options={data ? data : ["Select a option"]}
          onChange={(e) => setter(e.value)}
          placeholder="Select an option"
        />
      </div>
      <div className="w-full flex justify-end">
        <button
          disabled={loading}
          className={`w-full py-1 flex ${
            loading === true ? "bg-gray-600" : "bg-[blue]"
          }  items-center justify-center rounded`}
          onClick={() => handleSubmit()}
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default AddTolist;
