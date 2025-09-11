import Split from "react-split";
import ComponentA from "../components/ComponentA";
import ComponentB from "../components/ComponentB";
import ComponentC from "../components/ComponentC"; // bottom one

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Data from "../data/Tempdata";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { BarLoader } from "react-spinners";

export default function SplitLayout() {
  const axiosPrivate = useAxiosPrivate();
  const { id } = useParams(); // this will be the titleSlug
  const [questionData, setQuestionData] = useState<any>();
  const [data, setData] = useState({
    _id: "",
    QuestionId: "",
    __v: 0,
    companyTags: [],
    createdAt: "",
    creatorId: "",
    description: "",
    functionName: "",
    params: [],
    publicTestCase: [],
    solution: {
      javascript: "",
      python: "",
      java: "",
    },
    starterCode: [],
    timeLimit: 0,
    topicsCovered: [],
    updatedAt: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("this is data", data.starterCode);
  }, [data]);
  const handleRequest = async () => {
    setLoading(true);
    try {
      const response = await axiosPrivate.get("/questions/getquestiondetails", {
        params: {
          slug: id,
        },
      });
      setData(response.data.data);
      console.log(response.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    handleRequest();
  }, []);

  useEffect(() => {
    console.log(questionData);
  }, [questionData]);

  if (loading === true) {
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        <BarLoader color="white" />
      </div>
    );
  }
  return (
    <div className="h-screen w-screen  p-2 overflow-y-hidden">
      {/* <NavBar /> */}
      <Split
        direction="vertical"
        sizes={[70, 30]}
        minSize={10}
        gutter={(index, direction) => {
          const el = document.createElement("div");
          el.className = `my-gutter ${direction}`;
          return el;
        }}
        gutterSize={8}
        cursor="row-resize"
        className="flex flex-col h-full"
      >
        {/* TOP: horizontal split */}
        <Split
          direction="horizontal"
          sizes={[50, 50]}
          minSize={100}
          gutterSize={8}
          gutter={(index, direction) => {
            const el = document.createElement("div");
            el.className = `my-gutter ${direction}`;
            return el;
          }}
          cursor="col-resize"
          className="flex h-full"
        >
          <ComponentA data={data.description} />
          {data.starterCode.length > 0 && (
            <ComponentB preview={false} data={data.starterCode} />
          )}
        </Split>

        {/* BOTTOM panel */}
        <ComponentC testCase={data.publicTestCase} params={data.params} />
      </Split>
    </div>
  );
}
