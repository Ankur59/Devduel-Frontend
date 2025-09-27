import { useState } from "react";

import useAxiosPrivate from "./useAxiosPrivate";
import type { questionsdata } from "../types/questionsInterface";
import { AxiosError } from "axios";

const useFetchQuestions = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<AxiosError | null>(null);
  const [data, setData] = useState<questionsdata[]>();
  const axiosPrivate = useAxiosPrivate();

  const handleGetQuestions = async () => {
    try {
      setLoading(true);
      const response = await axiosPrivate.get("/questions/getallquestion");
      setData(response.data.data);
    } catch (error) {
      if (error instanceof AxiosError) setError(error);
    } finally {
      setLoading(false);
    }
  };

  return { handleGetQuestions, loading, error, data };
};

export default useFetchQuestions;
