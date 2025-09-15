import Split from "react-split";
import ComponentA from "../components/ComponentA";
import ComponentB from "../components/ComponentB";
import ComponentC from "../components/ComponentC"; // bottom one

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { BarLoader } from "react-spinners";

interface codeDataProp {
  languageId: number;
  label: string;
  code: string;
}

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
  const [codeData, setCodeData] = useState({
    languageId: 63,
    label: "JavaScript (Node.js)",
    code: "",
  });

  const handleRun = async () => {
    setLoading(true);
    try {
      await axiosPrivate.post("/execute/runcode", {
        sourceCode: codeData.code,
        languageCode: codeData.languageId,
        questionId: data._id,
        label: codeData.label,
      });
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const handleRequest = async () => {
    setLoading(true);
    try {
      const response = await axiosPrivate.get("/questions/getquestiondetails", {
        params: {
          slug: id,
        },
      });
      console.log("check here", response.data.data);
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
    console.log(codeData);
  }, [codeData]);

  // useEffect(() => {
  //   console.log(questionData);
  // }, [questionData]);

  if (loading === true) {
    return (
      <div className="w-screen h-screen flex items-center justify-center">
        <BarLoader color="white" />
      </div>
    );
  }
  return (
    <div className="h-screen w-screen bg-[black] p-2 overflow-y-hidden">
      {/* <NavBar /> */}
      <button
        className="bg-green-500 rounded-2xl px-10 text-black"
        onClick={() => {
          handleRun();
        }}
      >
        Run
      </button>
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
            <ComponentB
              preview={false}
              data={data.starterCode}
              setCodeData={setCodeData}
            />
          )}
        </Split>

        {/* BOTTOM panel */}
        <ComponentC testCase={data.publicTestCase} params={data.params} />
      </Split>
    </div>
  );
}

export type { codeDataProp };
