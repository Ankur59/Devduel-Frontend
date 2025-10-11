import { axiosPrivate } from "@/api/axios";
import ActivityCalendar from "react-activity-calendar";
const year = 2025;
// Helper function to generate random data for a full year
const generateRandomData = () => {
  const data = [];
  const year = 2025; // You can change the year here
  const startDate = new Date(year, 0, 1); // January 1st of the specified year
  const endDate = new Date(year, 9, 31); // December 31st of the specified year

  for (let d = startDate; d <= endDate; d.setDate(d.getDate() + 1)) {
    const dateString = d.toISOString().split("T")[0];
    const count = Math.floor(Math.random() * 10); // Random activity count between 0 and 9
    let level;
    console.log("this is count", data);
    // Determine the level based on the count
    if (count === 0) {
      level = 0;
    } else if (count > 0 && count <= 2) {
      level = 1;
    } else if (count > 2 && count <= 5) {
      level = 2;
    } else if (count > 5 && count <= 8) {
      level = 3;
    } else {
      level = 4;
    }

    data.push({
      date: dateString,
      count: count,
      level: level,
    });
  }
  return data;
};

export default function Calendar() {
  const data = generateRandomData();

  const handleGetActivities = () => {
    try {
      const response = axiosPrivate.get("/activity/getAllActivity",{
        params: {
          year: year,
        },
      });
    } catch (error) {
      if (error instanceof Error) console.log(error.message);
    }
  };

  return (
    <div className="p-2 rounded-2xl bg-[#282828] ">
      <ActivityCalendar
        data={data}
        theme={{
          light: ["#ebedf0", "#c6e48b", "#7bc96f", "#239a3b", "#196127"],
          dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
        }}
        labels={{
          months: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          totalCount: `{{count}} activities in ${year}`,

          legend: {
            less: "Less",
            more: "More",
          },
        }}
      />
    </div>
  );
}
