import React, { type ReactNode } from "react";

interface data {
  name: string;
  value: number;
  icon: ReactNode;
  lastWeekData: number;
}

interface Statsprops {
  data: data[];
}
const StatsCard = ({ data }: Statsprops) => {
  return (
    <div className="gap-2 p-2 flex flex-col">
      <div>Community Stats</div>
      {data.map((item, idx) => (
        <div className="flex gap-2" key={idx}>
          <div className=" py-2">{item.icon}</div>
          <div className=" flex flex-col justify-between py-1">
            <div>
              {item.name} {item.value}
            </div>
            <div className="flex text-[12px] text-[#A0A2A4]">
              last week {item.lastWeekData}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCard;
