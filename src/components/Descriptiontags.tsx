import React, { type ReactNode } from "react";

interface descriptionTagsProps {
  name: string;
  icon: ReactNode;
  getter: string;
  setter: React.Dispatch<React.SetStateAction<string>>;
  textColor1: string; // focused text color
  textColor2: string; // not focused text color
  logoColor1: string; // focused icon color
  logoColor2: string; // not focused icon color
}

const Descriptiontags = ({
  icon,
  name,
  setter,
  getter,
  textColor1,
  textColor2,
  logoColor1,
  logoColor2,
}: descriptionTagsProps) => {
  const active = getter === name;

  return (
    <div
      className={`w-max h-max flex justify-between items-center gap-1 hover:bg-[#57534ebc] cursor-pointer px-1 py-1 rounded select-none ${
        active ? textColor1 : textColor2
      }`}
      onClick={() => setter(name)}
    >
      <div className={active ? logoColor1 : logoColor2}>{icon}</div>
      <div>{name}</div>
    </div>
  );
};

export default Descriptiontags;
