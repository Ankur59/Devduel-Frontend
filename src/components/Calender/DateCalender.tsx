import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";
import Badge from "@mui/material/Badge";
import isToday from "dayjs/plugin/isToday";
import {
  PickersDay,
  type PickersDayProps,
} from "@mui/x-date-pickers/PickersDay";
import { DayCalendarSkeleton } from "@mui/x-date-pickers/DayCalendarSkeleton";
import { useEffect, type ComponentProps } from "react";

dayjs.extend(isToday);

function ServerDay(props: PickersDayProps & { highlightedDays?: number[] }) {
  const { highlightedDays = [], day, outsideCurrentMonth, ...other } = props;

  const isSelected =
    !props.outsideCurrentMonth &&
    highlightedDays.indexOf(props.day.date()) >= 0;

  return (
    <Badge
      key={props.day.toString()}
      overlap="circular"
      badgeContent={isSelected ? "🔥" : ""}
    >
      <PickersDay
        {...other}
        outsideCurrentMonth={outsideCurrentMonth}
        day={day}
      />
    </Badge>
  );
}
interface calenderProps {
  handleMonthChange: (month: string, year: string) => void;
  highlightedDays: number[];
  loading: boolean;
}
const BasicDateCalendar = ({
  handleMonthChange,
  highlightedDays,
  loading,
}: calenderProps) => {
  const today = dayjs();

  console.log("this is today", today.format());

  useEffect(() => {
    const date = today.format().split("-");
    handleMonthChange(date[0], date[1]);
  }, []);

  type MonthInstance = ReturnType<typeof dayjs>;
  type HandleChangeFn = (newMonth: MonthInstance) => void;

  const handleChange: HandleChangeFn = (newMonth) => {
    const date: string[] = newMonth.format("YYYY-MM-DD").split("-");
    handleMonthChange(date[0], date[1]);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateCalendar
        defaultValue={today}
        loading={loading}
        renderLoading={() => <DayCalendarSkeleton />}
        views={["day"]}
        slots={{
          day: ServerDay,
        }}
        slotProps={{
          day: {
            highlightedDays,
          } as ComponentProps<typeof ServerDay>,
        }}
        onMonthChange={handleChange}
        // shouldDisableDate={shouldDisableDate}
        sx={{
          // Header Styles (Month/Year Label and Arrows)
          "& .MuiPickersCalendarHeader-label": {
            color: "var(--foreground)",
          },

          "& .nextIconButton": {
            backgroundColor: "red",
          },
          // Ensure arrow icons (even disabled ones) are visible
          "& .MuiSvgIcon-root": {
            color: "var(--foreground)",
          },

          // Weekday Labels (Mon, Tue, Wed)
          "& .MuiDayCalendar-weekDayLabel": {
            color: "var(--foreground)",
          },

          // Day Numbers Container
          "& .MuiPickersDay-root": {
            color: "var(--foreground)",

            // Fix for dark disabled numbers: Use !important to override defaults
            "&.Mui-disabled": {
              // Styles for the disabled state itself (all days except today)
              color: "rgba(255, 255, 255, 0.5) !important",

              // 👇 CORRECT: Apply the hover style ONLY to disabled elements
            },

            "& .Mui-disabled:hover": {
              color: "red !important",
              backgroundColor: "yellow !important",
            },
            // Style for Today's Date (which is the only enabled date)
            "&.MuiPickersDay-today": {
              border: "1px solid white",
              color: "white",
            },

            // Style for the SELECTED date (which will be today)
            "&.Mui-selected": {
              backgroundColor: "#FAC800",
              color: "black",
              border: "none",
            },
          },
        }}
      />
    </LocalizationProvider>
  );
};

export default BasicDateCalendar;
