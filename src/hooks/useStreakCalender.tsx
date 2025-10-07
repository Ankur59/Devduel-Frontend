import React, { useState } from "react";
import useAxiosPrivate from "./useAxiosPrivate";

const useStreakCalender = () => {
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
        (item) => item.dayOfMonth
      );
      setCalendarStreak(formatted);
    } catch (error) {
      console.log(error);
    } finally {
      setCalendarLoading(false);
    }
  };


  return {
    handleStreakCall,
    calenderLoading,
    setCalendarLoading,
    calendarStreak,
    setCalendarStreak,
  };
};

export default useStreakCalender;
