import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import customEditorTheme from "../../EditorConfig/CustomStyles";
import JsLogo from "../icons/javascript";
import { githubDark } from "@uiw/codemirror-theme-github";
import PythonLogo from "../icons/python";
import JavaLogo from "../icons/java";
import type { commonPropsWithKey } from "./Basic";
import { useFormik } from "formik";
import { solutionSchema } from "./validation/Solution";
import { MdEditSquare } from "react-icons/md";
interface solutionProps {
  jsSolution: string;
  pySolution: string;
  javaSolutions: string;
}
const Solution = <T extends solutionProps>({
  setData,
  setter,
  setKey,
  data,
}: commonPropsWithKey<T>) => {
  const handlePrevious = (stepName: string, keyName: number) => {
    setter(stepName);
    setKey(keyName);
  };
  const {
    values,
    handleChange,
    setFieldTouched,
    handleSubmit,
    touched,
    errors,
  } = useFormik({
    initialValues: {
      jsSolution: data.jsSolution || "",
      pySolution: data.pySolution || "",
      javaSolution: data.javaSolutions || "",
    },
    onSubmit: () => {
      setData((prev) => ({
        ...prev,
        solutions: {
          javascript: values.jsSolution,
          python: values.pySolution,
          java: values.javaSolution,
        },
      }));

      setter("MetaData");
      setKey(3);
    },
    validationSchema: solutionSchema,
  });

  return (
    <div className="h-full w-full flex items-center justify-center px-5 py-7">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 w-[700px] border border-[#373737] rounded-2xl px-6 py-8 bg-[#282828] text-white"
      >
        {/* JavaScript Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Javascript Solution</span>
            <span>
              <JsLogo className="rounded" />
            </span>
          </label>

          <CodeMirror
            id="jsSolution"
            value={values.jsSolution}
            height="300px"
            theme={githubDark}
            extensions={[
              javascript({ jsx: true }),
              EditorView.lineWrapping,
              customEditorTheme,
            ]}
            onBlur={() => setFieldTouched("jsSolution", true)}
            onChange={handleChange("jsSolution")}
          />

          {touched.jsSolution && errors.jsSolution && (
            <p className="text-sm font-bold text-red-600 mt-1 pl-2">
              {errors.jsSolution}
            </p>
          )}
        </div>

        {/* Python Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Python Solution</span>
            <span>
              <PythonLogo className="rounded" />
            </span>
          </label>

          <CodeMirror
            id="pySolution"
            value={values.pySolution}
            height="300px"
            theme={githubDark}
            extensions={[python(), EditorView.lineWrapping, customEditorTheme]}
            onBlur={() => setFieldTouched("pySolution", true)}
            onChange={handleChange("pySolution")}
          />

          {touched.pySolution && errors.pySolution && (
            <p className="text-sm font-bold text-red-600 mt-1 pl-2">
              {errors.pySolution}
            </p>
          )}
        </div>

        {/* Java Solution */}
        <div className="flex flex-col gap-2">
          <label className="text-md tracking-wide font-bold text-lg text-white flex gap-2">
            <span>Java Solution</span>
            <span>
              <JavaLogo className="rounded" />
            </span>
          </label>

          <CodeMirror
            id="javaSolution"
            value={values.javaSolution}
            height="300px"
            theme={githubDark}
            extensions={[java(), EditorView.lineWrapping, customEditorTheme]}
            onBlur={() => setFieldTouched("javaSolution", true)}
            onChange={handleChange("javaSolution")}
          />

          {touched.javaSolution && errors.javaSolution && (
            <p className="text-sm font-bold text-red-600 mt-1 pl-2">
              {errors.javaSolution}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-600 py-2 rounded-md font-semibold transition"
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

export default Solution;
