import React, { type ReactNode } from "react";
interface descriptionTagsProps {
  name: string;
  icon: ReactNode;
}
const Descriptiontags = ({ icon, name }: descriptionTagsProps) => {
  return (
    <div className="w-max h-max flex justify-between items-center gap-1 hover:bg-[#57534e] cursor-pointer px-1 py-1 rounded select-none">
      <div>{icon}</div>
      <div>{name}</div>
    </div>
  );
};

export default Descriptiontags;
