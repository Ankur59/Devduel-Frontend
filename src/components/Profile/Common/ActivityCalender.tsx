import ActivityCalendar from "react-activity-calendar";
import { Tooltip as MuiTooltip } from "@mui/material";
import { Dropdown } from "primereact/dropdown";
import { useEffect } from "react";
import useAxiosPrivate from "@/hooks/useAxiosPrivate";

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
    console.log("please show this in console", streakData);
    const data = [];
    for (
      let d = startDate;
      d <= endDate;
      d = new Date(d.getFullYear(), d.getMonth() + 1, 1)
    ) {
      const endDate = new Date(d.getFullYear(), d.getMonth() + 1, 0);

      data.push({
        date: d.toISOString().split("T")[0],
        count: 0,
        level: 0,
      });
      data.push({
        date: endDate.toISOString().split("T")[0],
        count: 0,
        level: 0,
      });
      console.log(d < endDate);
    }
    const final = [...data, ...streakData];
    console.log("this is final", data);
    console.log("this is streakdata", streakData);
    return final;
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

// const handleGetActivities = async () => {
//   try {
//     const response = await axiosPrivate.get("/activity/getAllActivity", {
//       params: {
//         year: year,
//         day: "",
//         month: "",
//       },
//     });
//     console.log(response);
//   } catch (error) {
//     if (error instanceof Error) console.log(error.message);
//   }
// };
// useEffect(() => {
//   handleGetActivities();
// }, []);
