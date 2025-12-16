import React from "react";
import Chart from "react-apexcharts";
import { type ApexOptions } from "apexcharts";

interface CardProps {
  label: string;
  solved: number;
  total: number;
  color: string;
}

const QuestionCard: React.FC<CardProps> = ({ label, solved, total, color }) => {
  return (
    <div
      className="bg-[var(--nest-card)] border border-[var(--border-dark)] rounded-lg px-4 py-3 m-2 text-center"
      style={{ minWidth: "120px" }}
    >
      <h4 style={{ color, fontSize: "18px", fontWeight: "bold", margin: 0 }}>
        {label}
      </h4>
      <p
        style={{
          color: "var(--foreground)",
          fontSize: "16px",
          margin: "5px 0 0 0",
        }}
      >
        {solved}/{total}
      </p>
    </div>
  );
};

interface QuestionData {
  total: number;
  level: string;
  solved: number;
}

const QuestionCharts: React.FC<{ data: QuestionData[] }> = ({ data }) => {
  // Colors in the order of [Medium, Easy, Hard]
  const colors = ["var(--yellow)", "var(--green)", "var(--red)"];
  const labels = ["Medium", "Easy", "Hard"];

  // Calculate percentages based on array index
  const series = data.map((item) => (item.solved / item.total) * 100);

  const options: ApexOptions = {
    labels: labels,
    colors: colors,
    chart: {
      animations: { enabled: true, speed: 2000 },
      toolbar: { show: false },
    },
    plotOptions: {
      radialBar: {
        hollow: { margin: 10, size: "50%" },
        track: { background: "#E8EAEC", strokeWidth: "100%", margin: 5 },
        dataLabels: {
          show: true,

          name: { offsetY: 20, show: true, fontSize: "14px" },
          value: {
            formatter: (val: number) => `${Math.round(val)} %`,
            offsetY: -5,
            fontSize: "16px",
            color: "#ffffff",

            show: true,
          },
        },
      },
    },
    legend: {
      show: true,
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "14px",
      itemMargin: { horizontal: 10, vertical: 0 },
      labels: { colors: "var(--foreground)", useSeriesColors: false },
    },
    stroke: { lineCap: "round" },
  };

  return (
    <div className="bg-card rounded-2xl p-5 flex flex-wrap justify-center items-center border border-[var(--border-dark)]">
      {/* Radial Chart */}
      <div className="flex-shrink-0">
        <Chart options={options} series={series} type="radialBar" width="300" />
      </div>

      {/* Cards */}
      <div className="flex flex-col justify-center items-center ml-5">
        {data.map((item, index) => (
          <QuestionCard
            key={index}
            label={labels[index]}
            solved={item.solved}
            total={item.total}
            color={colors[index]}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionCharts;
