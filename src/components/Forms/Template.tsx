import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import type { codeTemplate } from "../../types/questionFormInterface";
import customEditorTheme from "../../EditorConfig/CustomStyles";
import { githubDark } from "@uiw/codemirror-theme-github";
import JavaLogo from "../icons/java";
import JsLogo from "../icons/javascript";
import PythonLogo from "../icons/python";
import type { commonPropsWithKey } from "./Basic";
import { useFormik } from "formik";
import { templateSchema } from "./validation/Template";
import { MdEditSquare } from "react-icons/md";

interface codeData {
  javaCode: string;
  pythonCode: string;
  jsCode: string;
}

const Template = <T extends codeData>({
  setData,
  setter,
  setKey,
  data,
}: commonPropsWithKey<T>) => {
  //

  const handleStructure = (
    jsCode: string,
    pyCode: string,
    javaCode: string
  ): { js: codeTemplate; python: codeTemplate; java: codeTemplate } => {
    const js: codeTemplate = {
      id: "javascript",
      label: "JavaScript (Node.js)",
      // extension: javascript({ jsx: true }),
      judge0Id: 63,
      boilerPlate: jsCode,
    };
    const python: codeTemplate = {
      id: "python",
      label: "Python 3",
      //  extension: python(),
      judge0Id: 71,
      boilerPlate: pyCode,
    };
    const java: codeTemplate = {
      id: "java",
      label: "Java (OpenJDK 13.0.1)",
      judge0Id: 62,
      boilerPlate: javaCode,
    };
    return { js, python, java };
  };

  const handlePrevious = (stepName: string, keyName: number) => {
    setter(stepName);
    setKey(keyName);
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setData((prev) => ({
  //     ...prev,
  //     Templates: [jsCode, pyCode, javaCode],
  //   }));
  //   console.log(jsCode, pyCode, javaCode);
  //   setter("Solution");
  //   setKey(2);
  // };
  const {
    values,
    handleChange,
    setFieldTouched,
    handleSubmit,
    touched,
    errors,
  } = useFormik({
    initialValues: {
      jsCode: data.jsCode || "",
      pyCode: data.pythonCode || "",
      javaCode: data.javaCode || "",
    },
    onSubmit: () => {
      const { js, python, java } = handleStructure(
        values.jsCode,
        values.pyCode,
        values.javaCode
      );
      // console.log(js, python, java);
      setData((prev) => ({
        ...prev,
        Templates: [js, python, java],
      }));

      setter("Solution");
      setKey(2);
    },
    validationSchema: templateSchema,
  });
  return (
    <div className="h-full w-full flex items-center justify-center  px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[700px] border border-[#676666] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* JavaScript Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Javascript</span>
            <span>
              <JsLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            id="jsCode"
            value={values.jsCode}
            height="300px"
            theme={githubDark}
            onBlur={() => setFieldTouched("jsCode", true)}
            extensions={[
              javascript({ jsx: true }),
              EditorView.lineWrapping,
              customEditorTheme,
            ]}
            onChange={handleChange("jsCode")}
          />
          {touched.jsCode && errors.jsCode && (
            <p className="text-sm font-bold text-red-600 mt-1 pl-2">
              {errors.jsCode}
            </p>
          )}
        </div>

        {/* Python Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Python</span>
            <span>
              <PythonLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            id="pyCode"
            value={values.pyCode}
            height="300px"
            theme={githubDark}
            extensions={[python(), EditorView.lineWrapping, customEditorTheme]}
            onBlur={() => setFieldTouched("pyCode", true)}
            onChange={handleChange("pyCode")}
          />

          {touched.pyCode && errors.pyCode && (
            <p className="text-sm font-bold text-red-600 mt-1 pl-2">
              {errors.pyCode}
            </p>
          )}
        </div>

        {/* Java Editor */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Java</span>
            <span>
              <JavaLogo className="rounded" />
            </span>
          </label>
          <CodeMirror
            id="javaCode"
            value={values.javaCode}
            height="300px"
            theme={githubDark}
            extensions={[java(), EditorView.lineWrapping, customEditorTheme]}
            onBlur={() => setFieldTouched("javaCode", true)}
            onChange={handleChange("javaCode")}
          />

          {touched.javaCode && errors.javaCode && (
            <p className="text-sm font-bold text-red-600 mt-1 pl-2">
              {errors.javaCode}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-600 py-2 rounded-md cursor-pointer font-semibold transition"
          // onClick={() => console.log(values)}
        >
          Next
        </button>
        <button
          // type="submit"
          className="bg-blue-600 py-2 cursor-pointer rounded-md font-semibold flex  items-center gap-2 justify-center transition"
          onClick={() => handlePrevious("Basic", 0)}
        >
          <span>
            <MdEditSquare />
          </span>
          <span>Previous</span>
        </button>
      </form>
    </div>
  );
};
export default Template;
