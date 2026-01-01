import { CircleCheckBig, LockKeyhole } from "lucide-react";
import React, { type ReactNode } from "react";

interface descriptionTagsProps {
  name: string;
  icon: ReactNode;
  getter: string;
  textColor1: string; // focused text color
  textColor2: string; // not focused text color
  logoColor1: string; // focused icon color
  logoColor2: string; // not focused icon color
  personalKey: number;
  currentKey: number;
}

const Descriptiontags = ({
  icon,
  name,
  getter,
  textColor1,
  textColor2,
  logoColor1,
  logoColor2,

  personalKey,
  currentKey,
}: descriptionTagsProps) => {
  const active = getter === name;

  return (
    <div
      className={`w-max h-max flex justify-between items-center gap-1   px-1 py-1 rounded select-none ${
        active ? textColor1 : textColor2
      }
        ${personalKey > currentKey ? "cursor-not-allowed" : "cursor-default"}
      `}
      // onClick={() => setter(name)} because i don't want to change navigation on click just next and previous button should be there
    >
      {personalKey < currentKey ? (
        <CircleCheckBig color="#00A63E" size={17}/>
      ) : personalKey > currentKey ? (
        <LockKeyhole color="red" size={21} />
      ) : (
        <div className={active ? logoColor1 : logoColor2}>{icon}</div>
      )}
      <div>{name}</div>
    </div>
  );
};

export default Descriptiontags;
