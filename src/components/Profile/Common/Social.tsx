import { type ReactNode } from "react";

interface dataProps {
  icon: ReactNode;
  name: string;
}
interface socialProps {
  data: dataProps[];
}
const Social = ({ data }: socialProps) => {
  return (
    <div className="gap-2 p-2 flex flex-col">
      <div>Socials</div>
      {data.map((item, idx) => (
        <div
          className={`flex gap-4 truncate ${item.name !== "Not Provided"?"cursor-pointer":"cursor-not-allowed"}`}
          key={idx}
          onClick={() =>
            item.name != "Not Provided" && window.open(item.name, "_blank")
          }
        >
          <div className=" py-2">{item.icon}</div>
          <div className=" flex flex-col justify-between py-1">
            <div>{item.name}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Social;
