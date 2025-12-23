import { useState } from "react";

import useAxiosPrivate from "./useAxiosPrivate";
import type { questionsdata } from "../types/questionsInterface";
import { AxiosError } from "axios";

const useFetchQuestions = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<AxiosError | null>(null);
  const [questionData, setData] = useState<questionsdata[]>([]);
  const [nextIndex, setNextIndex] = useState<number>(0);
  const axiosPrivate = useAxiosPrivate();

  const handleGetQuestions = async (filter: string) => {
    try {
      setLoading(true);
      const response = await axiosPrivate.get("/questions/getallquestion", {
        params: {
          ...(filter !== "All Topics" && { filter: filter }),
        },
      });
      setData(response.data.data.questions);
      setNextIndex(response.data.data.nextId);
    } catch (error) {
      if (error instanceof AxiosError) setError(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleGetQuestions,
    loading,
    error,
    questionData,
    nextIndex,
    setData,
    setNextIndex,
  };
};

export default useFetchQuestions;
