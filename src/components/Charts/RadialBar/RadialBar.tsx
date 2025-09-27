import React, { Component } from "react";
// Assuming 'react-apexcharts' has its own typings or you're using a common type library for 'Chart'
import Chart from "react-apexcharts";
// You might need to install: npm install @types/apexcharts @types/react-apexcharts

// --- 1. Define Props for QuestionCard ---
interface CardProps {
  label: string;
  solved: number;
  total: number;
  color: string;
}

// --- Reusable QuestionCard Component (Typed Functional Component) ---
// Use React.FC<CardProps> or (props: CardProps) => JSX.Element
const QuestionCard: React.FC<CardProps> = ({ label, solved, total, color }) => {
  return (
    <div
      className="bg-[#343434] rounded-lg px-4 py-3 m-2 text-center" // Tailwind CSS for styling
      style={{ minWidth: "120px" }} // Give it a consistent minimum width
    >
      <h4
        style={{
          color: color,
          fontSize: "18px",
          fontWeight: "bold",
          margin: "0",
        }}
      >
        {label}
      </h4>
      <p style={{ color: "#fff", fontSize: "16px", margin: "5px 0 0 0" }}>
        {solved}/{total}
      </p>
    </div>
  );
};

// --- 2. Define Types for QuestionCharts Component ---

// A simple structure for solved/total pairs
interface DifficultyData {
  solved: number;
  total: number;
}

// ApexCharts options structure (simplified for state)
interface ApexChartOptions {
  labels: string[];
  colors: string[];
  chart: {
    animations: {
      enabled: boolean;
      easing: string;
      speed: number;
    };
    toolbar: {
      show: boolean;
    };
  };
  plotOptions: {
    radialBar: {
      hollow: {
        margin: number;
        size: string;
      };
      track: {
        background: string;
        strokeWidth: string;
        margin: number;
      };
      dataLabels: {
        show: boolean;
        name: {
          offsetY: number;
          show: boolean;
          fontSize: string;
        };
        value: {
          formatter: (val: number) => string; // Typed function signature
          offsetY: number;
          fontSize: string;
          show: boolean;
        };
      };
    };
  };
  legend: {
    show: boolean;
    position: "bottom" | "top" | "left" | "right";
    horizontalAlign: "center" | "left" | "right";
    fontSize: string;
    itemMargin: {
      horizontal: number;
      vertical: number;
    };
    labels: {
      colors: string;
      useSeriesColors: boolean;
    };
  };
  stroke: {
    lineCap: "round";
  };
}

// Define the State structure for QuestionCharts
interface QuestionChartsState {
  options: ApexChartOptions;
  series: number[]; // Array of percentages
  easy: DifficultyData;
  medium: DifficultyData;
  hard: DifficultyData;
}

// Define Props structure (empty in this case, but good practice)
type QuestionChartsProps = object;

// --- Main QuestionCharts Component (Typed Class Component) ---
class QuestionCharts extends Component<
  QuestionChartsProps,
  QuestionChartsState
> {
  // Define instance property 'colors' with its type
  private colors: string[];

  constructor(props: QuestionChartsProps) {
    // Type the constructor argument
    super(props);

    // 1. Define your data (same as before)
    const easySolved = 400;
    const easyTotal = 901;
    const easyPercentage = (easySolved / easyTotal) * 100;

    const mediumSolved = 400;
    const mediumTotal = 1920;
    const mediumPercentage = (mediumSolved / mediumTotal) * 100;

    const hardSolved = 90;
    const hardTotal = 870;
    const hardPercentage = (hardSolved / hardTotal) * 100;

    // Define colors once for consistency and assign to the typed instance property
    this.colors = ["#1CBABA", "#FFB200", "#D23636"];

    // Initialize state with the defined type structure
    this.state = {
      options: {
        labels: ["Easy", "Med.", "Hard"],
        colors: this.colors,
        chart: {
          animations: {
            enabled: true,
            easing: "easeinout",
            speed: 2000,
          },
          toolbar: {
            show: false,
          },
        },
        plotOptions: {
          radialBar: {
            hollow: {
              margin: 10,
              size: "50%",
            },
            track: {
              background: "#E8EAEC",
              strokeWidth: "100%",
              margin: 5,
            },
            dataLabels: {
              show: true,
              name: {
                offsetY: 20,
                show: true,
                fontSize: "14px",
              },
              value: {
                formatter: function (val) {
                  // val is a number
                  return `${Math.round(val)}%`;
                },
                offsetY: -5,
                fontSize: "16px",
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
          itemMargin: {
            horizontal: 10,
            vertical: 0,
          },
          labels: {
            colors: "#fff",
            useSeriesColors: false,
          },
        },
        stroke: {
          lineCap: "round",
        },
      },
      series: [easyPercentage, mediumPercentage, hardPercentage],
      // Store raw data for cards here
      easy: { solved: easySolved, total: easyTotal },
      medium: { solved: mediumSolved, total: mediumTotal },
      hard: { solved: hardSolved, total: hardTotal },
    };
  }

  render() {
    // Access the solved/total values from state for the cards
    const { easy, medium, hard } = this.state;

    return (
      <div className="bg-[#282828] rounded-2xl p-5 flex flex-wrap justify-center items-center">
        {/* Radial Chart */}
        <div className="flex-shrink-0">
          {" "}
          {/* Prevents chart from shrinking */}
          <Chart
            options={this.state.options}
            series={this.state.series}
            type="radialBar"
            width="300"
          />
        </div>

        {/* Cards Container */}
        <div className="flex flex-col justify-center items-center ml-5">
          {" "}
          {/* ml-5 adds margin to the left of cards */}
          <QuestionCard
            label="Easy"
            solved={easy.solved}
            total={easy.total}
            color={this.colors[0]}
          />
          <QuestionCard
            label="Med."
            solved={medium.solved}
            total={medium.total}
            color={this.colors[1]}
          />
          <QuestionCard
            label="Hard"
            solved={hard.solved}
            total={hard.total}
            color={this.colors[2]}
          />
        </div>
      </div>
    );
  }
}

export default QuestionCharts;
