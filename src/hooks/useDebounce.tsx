import { useRef } from "react";
import useStreakCalender from "./useStreakCalender";

const useDebounce = () => {
  const { setCalendarLoading } = useStreakCalender();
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
  return { debounceCalls };
};

export default useDebounce;
