import React from "react";

const Skills = () => {
  const data = [
    {
      level: "Advanced",
      color: "red",
    },
    {
      level: "Intermediate",
      color: "yellow",
    },
    {
      level: "Fundamental",
      color: "green", // Note: Changed to lowercase 'g'
    },
  ];

  return (
    <div className="gap-2 mt-2 p-2 flex flex-col">
      Skills
      <div className="flex flex-col gap-2">
        {data.map((item, idx) => (
          <>
            <div key={idx} className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {/* Correct way to use dynamic colors with inline styles */}
                <div
                  className="aspect-square h-1 w-1 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <div>{item.level}</div>
            </div>
            <div className="text-gray-500 mt-2">Not enough data to show</div>
          </>
        ))}
      </div>
      {/* "Not enough data" div outside the map loop */}
    </div>
  );
};

export default Skills;
