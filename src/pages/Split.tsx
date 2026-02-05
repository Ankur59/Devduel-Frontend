import Split from "react-split";
import ComponentA from "../components/ComponentA";
import ComponentB from "../components/ComponentB";
import ComponentC from "../components/ComponentC"; // bottom one
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import LoadingScreen from "../components/Loading";
import { NavigationBar } from "../components/ExecutionNavbar/Navigation";
import { type TestResult } from "../components/ExecutionBottom/Testresult";
import { type QuestionProp } from "../components/ComponentA";
import { type codeTemplate } from "@/types/questionFormInterface";
import { toast } from "react-toastify";
import { type feedback } from "@/components/Result";

interface codeDataProp {
  languageId: number;
  label: string;
  code: string;
}

export default function SplitLayout() {
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();
  const { id } = useParams(); // this will be the titleSlug
  const [finalExec, setFinalExec] = useState({
    memory: "",
    status: "",
    output: [],
    time: 0,
  });
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [section, setsection] = useState("Testcase");
  const [result, setresult] = useState<TestResult>();
  const [compASection, setCompASection] = useState("Description");

  const [aiFeedback, setAiFeedback] = useState<feedback>({
    efficiency: "",
    readability: "",
    bestPractices: "",
    overall: "",
  });
  const [paying, setPaying] = useState(false);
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

  const [codeTemplate, setCodeTemplate] = useState<codeTemplate>({
    id: "javascript",
    label: "loading",
    // extension: LanguageSupport;
    judge0Id: 63,
    boilerPlate: "loading",
  });
  const [basicInfo, setBasicInfo] = useState<QuestionProp>({
    difficulty: "unknown",
    title: "Not Found",
    questionId: "0",
    tags: ["Not found"],
    isSolved: false,
    companyTags: ["No tags"],
  });
  const [loading, setLoading] = useState(false);
  const [codeData, setCodeData] = useState({
    languageId: 63,
    label: "JavaScript (Node.js)",
    code: "",
  });

  const handleRun = async () => {
    setRunning(true);
    try {
      const response = await axiosPrivate.post("/execute/runcode", {
        sourceCode: codeData.code,
        languageCode: codeData.languageId,
        questionId: data.QuestionId,
        label: codeData.label,
      });
      console.log("shape of results", response.data.data);
      setresult(response.data.data);

      setsection("Testresult");
    } catch (error) {
      console.log(error);
    } finally {
      setRunning(false);
    }
  };
  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const response = await axiosPrivate.post("/execute/submit", {
        sourceCode: codeData.code,
        languageCode: codeData.languageId,
        questionId: data.QuestionId,
        label: codeData.label,
      });
      setFinalExec(response?.data?.data.response);
      if (response?.data?.data.celebrate) {
        toast.success(`Rating earned ${response?.data?.data.points}`);
      }
      setAiFeedback(response.data?.data?.feedback);
      setCompASection("Result");
    } catch (error) {
      console.log(error);
    } finally {
      setSubmitting(false);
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
      setData(response.data.data.Details);
      setCodeData((prev) => ({
        ...prev,
        code: response.data.data.Details.starterCode[0].boilerPlate,
      }));
      setCodeTemplate(response.data.data.Details.starterCode[0]);
      setBasicInfo(response.data.data.BasicInfo);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    handleRequest();
  }, []);

  const handlePayment = async () => {
    try {
      setPaying(true);
      const response = await axiosPrivate.post("/payment/order");
      console.log(response.data.data);
      await addRazorpayScript();
      openCheckOut(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addRazorpayScript = () => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) {
        return resolve(true);
      }

      const razorpayScript = document.createElement("script");
      razorpayScript.src = "https://checkout.razorpay.com/v1/checkout.js";

      razorpayScript.onload = () => resolve(true);
      razorpayScript.onerror = () => reject(false);

      document.body.appendChild(razorpayScript);
    });
  };

  const onCheckOutEnd = () => {
    setPaying(false);
  };

  const openCheckOut = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,

      name: "DevDuel",
      description: "Premium Access",
      handler: (response) => {
        onPaymentSuccess(response);
        onCheckOutEnd();
      },
      modal: {
        ondismiss: () => {
          // console.log("On dismiss running");
          onCheckOutEnd();
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    // rzp.on("payment.failed", (response) => {
    //   console.log("on failed running");
    //   onCheckOutEnd();
    // });
  };

  const onPaymentSuccess = async (e) => {
    // console.log(e);
    try {
      const response = await axiosPrivate.post("/payment/verifyPayment", {
        order_id: e.razorpay_order_id || "",
        payment_id: e.razorpay_payment_id || "",
        signature: e.razorpay_signature || "",
      });
    } catch (error) {
      console.log(error);
    } finally {
      setPaying(false);
    }
  };

  // const onPaymentFaliure = async () => {};
  // if using loading in return then the component b is taking more space and gutter is not appearing solve it
  if (loading === true) {
    return <LoadingScreen loading={loading} />;
  }

  return (
    <>
      {/* {loading && <LoadingScreen loading={loading} />} */}
      <LoadingScreen loading={paying} />
      <NavigationBar
        onPlayClick={() => handleRun()}
        onSubmitClick={() => handleSubmit()}
        onBackClick={() => navigate(-1)}
        onUserClick={() => navigate("/profile")}
        onPremiumClick={() => handlePayment()}
        isRunning={running}
        isSubmitting={submitting}
      />
      <div className="h-[93vh] w-screen bg-[#0F0F0F] p-2 overflow-y-hidden">
        {/* <NavBar /> */}

        <Split
          direction="vertical"
          sizes={[70, 30]}
          minSize={50}
          gutter={(_, direction) => {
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
            gutter={(_, direction) => {
              const el = document.createElement("div");
              el.className = `my-gutter ${direction}`;
              return el;
            }}
            cursor="col-resize"
            className="flex h-full overflow-hidden"
          >
            <ComponentA
              data={data.description}
              section={compASection}
              finalExec={finalExec}
              feedback={aiFeedback}
              basicInfo={basicInfo}
              solutions={data.solution}
              questionId={data.QuestionId}
            />
            {data.starterCode.length > 0 && (
              <ComponentB
                preview={false}
                data={data.starterCode}
                code={codeData.code}
                setCodeData={setCodeData}
                options={codeTemplate}
                setoptions={setCodeTemplate}
              />
            )}
          </Split>

          {/* BOTTOM panel */}
          {
            <ComponentC
              testCase={data.publicTestCase}
              section={section}
              results={result}
            />
          }
        </Split>
      </div>
    </>
  );
}

export type { codeDataProp };
