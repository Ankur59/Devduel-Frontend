import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";
import isToday from "dayjs/plugin/isToday";

dayjs.extend(isToday);

const BasicDateCalendar = () => {
  const today = dayjs();

  // Logic to disable all dates except today
  const shouldDisableDate = (date) => {
    return !date.isSame(today, "day");
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateCalendar
        defaultValue={today}
        views={["day"]}
        shouldDisableDate={shouldDisableDate}
        // 👇 ADD THIS PROP TO DISABLE THE NEXT MONTH BUTTON
        slotProps={{
          nextIconButton: {
            disabled: true, // This disables the forward arrow
          },
        }}
        // The existing customization styles
        sx={{
          // Header Styles (Month/Year Label and Arrows)
          "& .MuiPickersCalendarHeader-label": {
            color: "white",
          },

          "& .nextIconButton": {
            backgroundColor: "red",
          },
          // Ensure arrow icons (even disabled ones) are visible
          "& .MuiSvgIcon-root": {
            color: "white",
          },

          // Weekday Labels (Mon, Tue, Wed)
          "& .MuiDayCalendar-weekDayLabel": {
            color: "white",
          },

          // Day Numbers Container
          "& .MuiPickersDay-root": {
            color: "white",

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
