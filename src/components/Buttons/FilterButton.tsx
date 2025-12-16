import React, { type ReactNode, type SetStateAction } from "react";

interface filterButtonProps {
  name: string;
  logo: ReactNode;
  setter: React.Dispatch<SetStateAction<string>>;
  getter: string;
  logocolor1: string;
}

const FilterButton = ({
  name,
  logo,
  setter,
  getter,
  logocolor1,
}: filterButtonProps) => {
  return (
    <div
      className={`px-5 py-2  ${
        getter === name ? "bg-white" : "bg-card"
      }  broder rounded-2xl flex items-center justify-center cursor-pointer select-none border border-[var(--border-dark)] `}
      onClick={() => setter(name)}
    >
      <div className="flex w-fit items-center justify-center gap-2">
        <div
          className={
            `
    ${getter === name ? "text-[#262626]" : ""}` // Only apply the static color class
          }
          style={{
            color: getter !== name ? logocolor1 : undefined,
          }}
        >
          {logo}
        </div>
        <div
          className={`
          ${getter === name ? "text-[#252A3B]" : "text-foreground"}
           flex shrink-0
          `}
        >
          {name}
        </div>
      </div>
    </div>
  );
};

export default FilterButton;
