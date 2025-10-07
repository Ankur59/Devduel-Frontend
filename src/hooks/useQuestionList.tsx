import { AxiosError } from "axios";
import useAxiosPrivate from "./useAxiosPrivate";
import { useState } from "react";

const useQuestionLists = () => {
  const axiosPrivate = useAxiosPrivate();

  const [listNames, setListNames] = useState(["No Lists Found"]);
  const [listLoading, setListLoading] = useState<boolean>();
  //
  const [listData, setListData] = useState([{
    title: "",
    visibility: "",
    _id: "",
  }]);

  //Funtion to fetch just names of all the lists from DB
  const handleListNames = async () => {
    try {
      setListLoading(true);
      const response = await axiosPrivate.get("/lists/getListNames");
      setListNames(response.data.message);
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log("list name getting error", error);
      }
    } finally {
      setListLoading(false);
    }
  };

  //To fetch details of the list for rendering cards
  const handleAllList = async () => {
    try {
      const response = await axiosPrivate.get("/lists/getAllList");
      if (response.data.statusCode === 201) {
        console.log("here", response.data.message);
        setListData(response.data.message);
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log("lklk", error);
      }
    }
  };

  return {
    handleListNames,
    setListNames,
    listNames,
    listLoading,
    setListLoading,
    //
    handleAllList,
    setListData,
    listData,
  };
};

export default useQuestionLists;
