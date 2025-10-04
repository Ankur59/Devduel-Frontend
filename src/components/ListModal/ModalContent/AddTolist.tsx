import "react-dropdown/style.css";
import Dropdown from "react-dropdown";
import { IoMdClose } from "react-icons/io";

interface listProps {
  data: string[];
  onclose: () => void;
}

const AddTolist = ({ data, onclose }: listProps) => {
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
          // onChange={this._onSelect}
          //   value={"ddddd"}
          placeholder="Select an option"
        />
      </div>
      <div className="w-full flex justify-end">
        <button className="bg-blue-500 px-10 py-1 rounded-xl">Add</button>
      </div>
    </div>
  );
};

export default AddTolist;
