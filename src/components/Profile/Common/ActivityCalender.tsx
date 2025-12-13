import ActivityCalendar from "react-activity-calendar";
import { Tooltip as MuiTooltip } from "@mui/material";
import { Dropdown } from "primereact/dropdown";
import React, { useEffect } from "react";
import useAxiosPrivate from "@/hooks/useAxiosPrivate";
import getLocalDateString from "../helpers/dateToLocalString";

export interface activityProps {
  date: string;
  count: number;
  level: number;
}

interface calendarProps {
  year: { year: number }[];
  selectedYear: { year: number };
  setSelectedYear: React.Dispatch<React.SetStateAction<{ year: number }>>;
  fullActivity: activityProps[];
  setFullactivity: React.Dispatch<React.SetStateAction<activityProps[]>>;
}

interface details {
  date: string;
  count: number;
  level: number;
}

type AccPops = {
  [K in 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 as number]?: details[];
};

export default function Calendar({
  year,
  selectedYear,
  setSelectedYear,
  fullActivity,
  setFullactivity,
}: calendarProps) {
  const axiosPrivate = useAxiosPrivate();

  const generateRandomData = async (year: number) => {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 1);

    const streakData: details[] = await handleGetActivities();

    const groupedData = streakData.reduce<AccPops>((acc, item) => {
      const date = new Date(item.date);
      const month = date.getMonth();
      console.log("acc", acc);
      if (!acc[month]) acc[month] = [];
      acc[month]!.push(item);

      return acc;
    }, {} as AccPops);
    const data: activityProps[] = [];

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
    // console.log("hghgh", groupedData);
    if (Object.keys(groupedData).length !== 0) {
      data.map((_, idx) => {
        if (groupedData[idx]) {
          data.splice(idx * 2 + 1, 0, ...groupedData[idx]);
        }
      });
    }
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
    const handleFinalCall = async () => {
      setFullactivity(await generateRandomData(selectedYear.year));
    };
    handleFinalCall();
  }, [selectedYear]);

  return (
    <div className="bg-card rounded-2xl border border-[var(--border-dark)] p-2 flex items-center flex-col pl-10">
      <div className="w-full ">
        <Dropdown
          options={year}
          value={selectedYear}
          optionLabel="year"
          placeholder="2025"
          onChange={(e) => setSelectedYear(e.value)}
          className="gap-2 px-2 py-1 font-bold text-foreground hover:bg-card rounded"
          panelClassName="bg-[#2a2a2a] text-[red] px-2 font-bold"
        />
      </div>
      <div className="w-full">
        <ActivityCalendar
          data={fullActivity}
          loading={fullActivity.length > 0 ? false : true}
          theme={{
            // light: ["#ebedf0", "#c6e48b", "#7bc96f", "#239a3b", "#196127"],
            dark: [
              "var(--activity-1)",
              "var(--activity-2)",
              "var(--activity-3)",
              "var(--activity-4)",
              "var(--activity-5)",
            ],
          }}
          blockRadius={3}
          blockMargin={6}
          renderBlock={(block, activity) => (
            <MuiTooltip
              title={`${activity.count} activities on ${activity.date}`}
              componentsProps={{
                tooltip: {
                  sx: {
                    color: "#fff", // text color
                    backgroundColor: "#1A1A1A", // optional
                    fontSize: "12px", // optional
                  },
                },
              }}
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
            totalCount: `{{count}} activities in ${selectedYear.year}`,

            legend: {
              less: "Less",
              more: "More",
            },
          }}
        />
      </div>
    </div>
  );
}
