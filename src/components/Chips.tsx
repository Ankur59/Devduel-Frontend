import React, { type SetStateAction } from "react";
import { GoPlus } from "react-icons/go";
import { IoRemove } from "react-icons/io5";

interface chipsProps {
  data: string;
  setter: React.Dispatch<React.SetStateAction<string[]>>;
  getter: string[];
}
interface changeProps {
  data: string;
  getter: string[];
  setter: React.Dispatch<SetStateAction<string[]>>;
}
const handleChange = ({ data, getter, setter }: changeProps) => {
  if (getter.includes(data)) {
    setter(getter.filter((item) => item !== data));
  } else {
    setter((prev) => [...prev, data]);
  }
};

const Chips = ({ data, setter, getter }: chipsProps) => {
  return (
    <div
      className={`px-2.5 py-1 ${
        getter.includes(data)
          ? "bg-[#278CDD] text-white"
          : "bg-[#EFEFEF] text-[#5b5a5a]"
      } bg-[#278CDD]  font-bold rounded-2xl max-w-max gap-2 flex items-center hover:cursor-pointer`}
      title={getter.includes(data) ? "Click to Remove" : "Click to Add"}
      onClick={() => handleChange({ data, getter, setter })}
    >
      {data}
      {getter.includes(data) ? <IoRemove /> : <GoPlus color="black" />}
    </div>
  );
};

export default Chips;
