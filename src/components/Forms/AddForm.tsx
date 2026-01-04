import { useState } from "react";
import Basic from "./Basic";
import Template from "./Template";
import Solution from "./Solution";
import PublicTest from "./PublicTest";
import type { finalData } from "../../types/questionFormInterface";
import Tags from "./Tags";
import Preview from "./Preview";
import MetaData from "./MetaData";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import PrivateTest from "./PrivateTest";
import { PuffLoader } from "react-spinners";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import AddQuestionNav from "../AddQuestion/AddQuestionNav";

const AddForm = () => {
  const axiosPrivate = useAxiosPrivate();
  const [data, setData] = useState<finalData>({
    title: "",
    description: "",
    difficulty: "",
    Templates: [
      // Don't change the order of this objects
      {
        id: "java",
        label: "Java (OpenJDK 13.0.1)",
        judge0Id: 62,
        boilerPlate: "",
      },
      {
        id: "python",
        label: "Python 3",
        //  extension: python(),
        judge0Id: 71,
        boilerPlate: "",
      },
      {
        id: "javascript",
        label: "JavaScript (Node.js)",
        // extension: javascript({ jsx: true }),
        judge0Id: 63,
        boilerPlate: "",
      },
    ],
    publicTestCase: [],
    privateTestCase: [],
    companyTags: [],
    topics: [],
    solutions: { java: "", python: "", javascript: "" },
    functionName: "",
    params: [{ name: "", type: "number" }],
    executionTime: 0,
  });

  const [loading, setLoading] = useState(false);

  const [getValue, setValue] = useState<string>("Basic");
  const [key, setKey] = useState<number>(0);
  const handleSubmit = async () => {
    setLoading(true);
    setTimeout(async () => {
      try {
        const response = await axiosPrivate.post("/admin/createquestion", {
          title: data.title,
          description: data.description,
          difficulty: data.difficulty,
          templates: data.Templates,
          publicTestCase: data.publicTestCase,
          privateTestCase: data.privateTestCase,
          companyTags: data.companyTags,
          topics: data.topics,
          solution: data.solutions,
          functionName: data.functionName,
          params: data.params,
          timeLimit: data.executionTime,
        });
        if (response.status === 201) {
          toast.success(response.statusText);
        }
      } catch (err) {
        if (err instanceof AxiosError) toast.error("Something Went Wrong");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="w-[calc(100vw-20px)] flex    items-center justify-center flex-col gap-1 ">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md z-50">
          <div className="p-6 rounded-2xl bg-white/10 border border-white/20 shadow-lg">
            <PuffLoader color="#4ade80" size={80} />
            <p className="mt-4 text-white font-mono text-sm tracking-widest">
              Sending Review For...
            </p>
          </div>
        </div>
      )}
      <AddQuestionNav
        getValue={getValue}
        setValue={setValue}
        currentKey={key}
      />
      {/* {getValue === "Preview" ? (
        !data.publicTestCase?.length ||
        !data.Templates?.length ||
        !data.description ? (
          <div className="">Not Enough Data</div>
        ) : (
          <div>
            <span className="text-green-500">
              This is how the user will see the question
            </span>
            <button
              className="px-2 py-2 bg-green-600 mx-2 my-1 rounded-2xl font-bold hover:cursor-pointer"
              onClick={handleSubmit}
            >
              Final Submit
            </button>
          </div>
        )
      ) : null} */}

      {getValue === "Basic" && (
        <Basic
          setData={setData}
          setter={setValue}
          setKey={setKey}
          data={{
            title: data.title,
            description: data.description,
            difficulty: data.difficulty,
          }}
        />
      )}

      {getValue === "Code Template" && (
        <Template
          setData={setData}
          setter={setValue}
          setKey={setKey}
          data={{
            javaCode: data.Templates[0].boilerPlate,
            pythonCode: data.Templates[1].boilerPlate,
            jsCode: data.Templates[2].boilerPlate,
          }}
        />
      )}
      {getValue === "Solution" && (
        <Solution
          setData={setData}
          setter={setValue}
          setKey={setKey}
          data={data.solutions}
        />
      )}
      {getValue === "MetaData" && (
        <MetaData
          setData={setData}
          setter={setValue}
          setKey={setKey}
          data={{
            functionName: data.functionName,
            params: data.params,
            executionTime: data.executionTime,
          }}
        />
      )}
      {getValue === "Public Testcase" && (
        <PublicTest
          setData={setData}
          setter={setValue}
          params={data.params}
          setKey={setKey}
          data={data.publicTestCase}
        />
      )}
      {getValue === "Private Testcase" && (
        <PrivateTest
          setData={setData}
          setter={setValue}
          params={data.params}
          setKey={setKey}
          data={data.privateTestCase}
        />
      )}
      {getValue === "Tags" && (
        <Tags
          setData={setData}
          setter={setValue}
          setKey={setKey}
          data={{ topics: data.topics, companyTags: data.companyTags }}
        />
      )}

      {getValue === "Preview" ? (
        !data.publicTestCase?.length ||
        !data.Templates?.length ||
        !data.description ? (
          <div className="h-screen flex text-white  backdrop-blur-sm items-center justify-center">
            Not Enough Data
          </div>
        ) : (
          <div className="h-full w-full flex text-white bg-red-600 backdrop-blur-sm items-center justify-center">
            <Preview getter={data} />
          </div>
        )
      ) : null}
    </div>
  );
};

export default AddForm;
