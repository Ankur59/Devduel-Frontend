import React from "react";
import { RadialBarChart, RadialBar, Tooltip } from "recharts";

const QuestionChart = ({ data, title }) => {
  if (!data || data.length === 0) return null;

  const solved = data[0].solved;
  const total = data[0].total;
  const solvedPercentage = (solved / total) * 100;
  const fill = data[0].fill;

  // The value of 3.6 converts a percentage (0-100) to degrees (0-360)
  const endAngle = 90 - solvedPercentage * 3.6;

  return (
    <div style={{ textAlign: "center" }}>
      <h4>{title}</h4>
      <RadialBarChart
        width={200}
        height={200}
        data={data}
        innerRadius="80%"
        outerRadius="100%"
        startAngle={90}
        endAngle={endAngle}
      >
        <RadialBar
          dataKey="solved"
          fill={fill}
          label={{
            position: "insideStart",
            fill: "#fff",
            formatter: (value) => `${value}/${total}`, // Show 'solved/total'
          }}
        />
        <Tooltip />
      </RadialBarChart>
    </div>
  );
};

export default QuestionChart;
