import { useRef, useState } from "react";
import useAxiosPrivate from "./useAxiosPrivate";

const useStreakCalender = () => {
  interface dayOfMonth {
    dayOfMonth: number;
  }
  const axiosPrivate = useAxiosPrivate();

  const [calenderLoading, setCalendarLoading] = useState<boolean>(false);
  const [calendarStreak, setCalendarStreak] = useState([]);

  const handleStreakCall = async (year: string, month: string) => {
    try {
      const response = await axiosPrivate.post("/streak/getStreakData", {
        year,
        month,
      });
      const formatted = response.data.data?.streak?.map(
        (item: dayOfMonth) => item.dayOfMonth
      );
      setCalendarStreak(formatted);
    } catch (error) {
      console.log(error);
    } finally {
      setCalendarLoading(false);
    }
  };

  const timerId = useRef<number | null>(null);

  const debounceCalls = (
    fn: (year: string, month: string) => Promise<void>,
    time: number
  ) => {
    return function (...args: Parameters<typeof fn>): void {
      if (timerId.current) {
        clearTimeout(timerId.current);
      }
      setCalendarLoading(true);
      const newTimerId = window.setTimeout(() => {
        fn(...args);
      }, time);
      timerId.current = newTimerId;
    };
  };
  const debouncedStreakCall = debounceCalls(handleStreakCall, 1000);

  return {
    handleStreakCall,
    calenderLoading,
    setCalendarLoading,
    calendarStreak,
    setCalendarStreak,
    debounceCalls,
    debouncedStreakCall,
  };
};

export default useStreakCalender;
