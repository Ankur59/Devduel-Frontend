import ActivityCalendar from "react-activity-calendar";
import { Tooltip as MuiTooltip } from "@mui/material";
import { Dropdown } from "primereact/dropdown";
import { useEffect } from "react";
import useAxiosPrivate from "@/hooks/useAxiosPrivate";

// Utility function to get YYYY-MM-DD string using LOCAL date components
// This prevents the date from rolling back when converting from UTC+05:30 to UTC.
const getLocalDateString = (date) => {
  // Get the local year, month, and day
  const year = date.getFullYear();
  // getMonth() is 0-indexed (Jan=0, Feb=1, etc.), so add 1
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export default function Calendar({
  year,
  selectedYear,
  setSelectedYear,
  fullActivity,
  setFullactivity,
}) {
  const axiosPrivate = useAxiosPrivate();

  const generateRandomData = async (year: number) => {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 1);

    const streakData = await handleGetActivities();
    const groupedData = streakData.reduce((acc, item) => {
      const date = new Date(item.date);
      const month = date.getMonth();

      if (!acc[month]) acc[month] = [];
      acc[month].push(item);
      return acc;
    }, {});
    console.log("this is grouped data", groupedData);
    const data = [];

    for (
      let d = startDate;
      d <= endDate;
      d = new Date(d.getFullYear(), d.getMonth() + 1, 1)
    ) {
      const endOfMonthDate = new Date(d.getFullYear(), d.getMonth() + 1, 0);

      const startDateString = getLocalDateString(d);
      const endDateString = getLocalDateString(endOfMonthDate);
      data.push({
        date: startDateString,
        count: 0,
        level: 0,
      });
      data.push({
        date: endDateString,
        count: 0,
        level: 0,
      });
    }
    if (groupedData.length !== 0) {
      data.map((item, idx) => {
        const existInGroup = groupedData[idx * 2];
        console.log(idx);
        console.log("coming here", groupedData[idx]);

        if (groupedData[idx]) {
          data.splice(idx * 2 + 1, 0, ...groupedData[idx]);
        }
      });
    }
    console.log("it will not work as its the rule", data);
    const final = [...data, ...streakData];
    console.log(data);
    return data;
  };

  const handleGetActivities = async () => {
    try {
      const response = await axiosPrivate.get("/activity/getAllActivity", {
        params: {
          year: selectedYear.year,
        },
      });
      // console.log(response.data.message.data);
      if (response.status === 200) return response.data.message.data;
      else {
        return [];
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log(error.message);
        return [];
      }
    }
  };

  useEffect(() => {
    console.log(selectedYear);
    const handleFinalCall = async () => {
      setFullactivity(await generateRandomData(selectedYear.year));
    };
    handleFinalCall();
    handleGetActivities();
  }, [selectedYear]);

  return (
    <div className="p-2 rounded-2xl bg-[#282828] ">
      <Dropdown
        options={year}
        value={selectedYear}
        optionLabel="year"
        placeholder="2025"
        onChange={(e) => setSelectedYear(e.value)}
        className="gap-2 px-2 py-1 font-bold text-[#b5b5b5] hover:bg-[#333333] rounded"
        panelClassName="bg-[#2a2a2a] text-[#b5b5b5] px-2 font-bold"
      />

      <ActivityCalendar
        data={fullActivity}
        loading={fullActivity.length > 0 ? false : true}
        theme={{
          light: ["#ebedf0", "#c6e48b", "#7bc96f", "#239a3b", "#196127"],
          dark: ["#3d3d3d", "#0e4429", "#006d32", "#26a641", "#39d353"],
        }}
        blockRadius={3}
        blockMargin={5}
        renderBlock={(block, activity) => (
          <MuiTooltip
            title={`${activity.count} activities on ${activity.date}`}
          >
            {block}
          </MuiTooltip>
        )}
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
