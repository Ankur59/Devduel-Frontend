import useAxiosPrivate from "@/hooks/useAxiosPrivate";
import { AxiosError } from "axios";
import React, { useEffect, type SetStateAction } from "react";
import SubmissionsCard from "./SubmissionsCard";

interface submissionData {
  timeTaken: string;
  memoryUsed: string;
  language: string;
  isPassed: true;
  createdAt: string;
}

interface SubmissionProps {
  setter: React.Dispatch<SetStateAction<submissionData[] | null>>;
  getter: submissionData[] | null;
  questionId: string;
}
const Submissions = ({ questionId, setter, getter }: SubmissionProps) => {
  const axiosPrivate = useAxiosPrivate();

  useEffect(() => {
    console.log("seeeeee", questionId);
  }, [questionId]);

  useEffect(() => {
    const handleGetSubmission = async () => {
      try {
        const response = await axiosPrivate.get(
          "/submissions/getAllSubmissions",
          {
            params: {
              questionsId: questionId,
            },
          }
        );
        console.log(response.data.message.submissions);
        setter(response.data.message.submissions);
      } catch (error) {
        if (error instanceof AxiosError) {
          console.log(error);
        }
      }
    };
    handleGetSubmission();
  }, []);

  return (
    <div className="px-3 py-2 h-[95%] bg-[#222323] w-full flex flex-col overflow-y-scroll ">
      <SubmissionsCard data={getter} />
    </div>
  );
};

export type { submissionData };
export default Submissions;
