import { Component } from "react";
import Chart from "react-apexcharts";

interface CardProps {
  label: string;
  solved: number;
  total: number;
  color: string;
}

// --- Reusable QuestionCard Component ---
const QuestionCard = ({ label, solved, total, color }: CardProps) => {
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

// --- Main QuestionCharts Component ---
class QuestionCharts extends Component {
  constructor(props) {
    super(props);

    // 1. Define your data (same as before)
    const easySolved = 400; // Updated to match image
    const easyTotal = 901; // Updated to match image
    const easyPercentage = (easySolved / easyTotal) * 100;

    const mediumSolved = 400; // Updated to match image
    const mediumTotal = 1920; // Updated to match image
    const mediumPercentage = (mediumSolved / mediumTotal) * 100;

    const hardSolved = 90; // Updated to match image
    const hardTotal = 870; // Updated to match image
    const hardPercentage = (hardSolved / hardTotal) * 100;

    // Define colors once for consistency
    this.colors = ["#1CBABA", "#FFB200", "#D23636"];

    this.state = {
      options: {
        labels: ["Easy", "Med.", "Hard"], // Labels for the chart's rings/legend
        colors: this.colors, // Use defined colors
        chart: {
          animations: {
            enabled: true,
            easing: "easeinout",
            speed: 2000,
          },
          toolbar: {
            show: false, // Hide default toolbar if not needed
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
                formatter: function (val, opts) {
                  // Access solved/total from component's state or props if needed
                  // For this example, we'll keep it simple or align with card values
                  const label = opts.w.config.labels[opts.seriesIndex];
                  // This is a bit tricky to get the *exact* original solved/total
                  // values dynamically from within the formatter if not pre-passed.
                  // For simplicity, we'll just show the percentage here,
                  // or you could pass an array of {solved, total} for direct lookup.
                  return `${Math.round(val)}%`; // Shows percentage on the bar
                },
                offsetY: -5,
                fontSize: "16px",
                show: true,
              },
              // Removed 'total' data label as it can clutter with separate cards
              // If you still want a 'Total' label, you can re-enable it and adjust.
            },
          },
        },
        legend: {
          show: true,
          position: "bottom", // Moved legend to bottom for better layout with cards
          horizontalAlign: "center",
          fontSize: "14px",
          itemMargin: {
            horizontal: 10,
            vertical: 0,
          },
          labels: {
            colors: "#fff", // White legend text for dark background
            useSeriesColors: false, // Let custom color array handle it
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
