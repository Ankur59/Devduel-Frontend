import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { githubDark } from "@uiw/codemirror-theme-github";
import ReactCodeMirror, { EditorView } from "@uiw/react-codemirror";
import React, { useRef } from "react";

interface solution {
  javascript?: string;
  python?: string;
  java?: string;
}

interface solutionProps {
  data: solution;
}

// ✅ Reusable LangChip component
interface LangChipProps {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const customSolutionThem = EditorView.theme({
  "&": {
    backgroundColor: "#161618 !important",
    border: "1px solid #2e2e2e", // 👈 border color
    borderRadius: "10px", // 👈 border radius
    overflow: "hidden",
  },
  ".cm-gutters": {
    backgroundColor: "#262626 !important",
  },
  ".cm-content": {
    caretColor: "#89b4fa",
    fontSize: "17 px",
    fontFamily: "Fira Code, monospace",
  },
});
const LangChip = ({ label, icon, onClick }: LangChipProps) => {
  return (
    <div
      onClick={onClick}
      className="px-2 py-2 bg-[#333333] rounded-2xl flex items-center gap-2 max-w-fit max-h-fit cursor-pointer hover:bg-[#3f3f3f] transition-colors"
    >
      <span className="max-h-fit">{icon}</span>
      {label}
    </div>
  );
};

// ✅ Main component
const CodeSolution = ({ data }: solutionProps) => {
  const jsRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const pythonRef = useRef<HTMLDivElement>(
    null
  ) as React.RefObject<HTMLDivElement>;
  const javaRef = useRef<HTMLDivElement>(
    null
  ) as React.RefObject<HTMLDivElement>;

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const noCursorTheme = EditorView.theme({
    ".cm-cursor": { display: "none !important" }, // hide cursor
    "&.cm-editor.cm-focused": { outline: "none" }, // remove blue focus outline
  });
  return (
    <div className="px-3 py-2 h-[95%] flex flex-col overflow-y-scroll bg-[#222323]">
      <div className="h-full px-2 py-2 max-w-fit max-h-fit flex items-start gap-2">
        <LangChip
          label="Javascript"
          onClick={() => scrollTo(jsRef)}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 48 48"
            >
              <path fill="#ffd600" d="M6,42V6h36v36H6z"></path>
              <path
                fill="#000001"
                d="M29.538 32.947c.692 1.124 1.444 2.201 3.037 2.201 1.338 0 2.04-.665 2.04-1.585 0-1.101-.726-1.492-2.198-2.133l-.807-.344c-2.329-.988-3.878-2.226-3.878-4.841 0-2.41 1.845-4.244 4.728-4.244 2.053 0 3.528.711 4.592 2.573l-2.514 1.607c-.553-.988-1.151-1.377-2.078-1.377-.946 0-1.545.597-1.545 1.377 0 .964.6 1.354 1.985 1.951l.807.344C36.452 29.645 38 30.839 38 33.523 38 36.415 35.716 38 32.65 38c-2.999 0-4.702-1.505-5.65-3.368L29.538 32.947zM17.952 33.029c.506.906 1.275 1.603 2.381 1.603 1.058 0 1.667-.418 1.667-2.043V22h3.333v11.101c0 3.367-1.953 4.899-4.805 4.899-2.577 0-4.437-1.746-5.195-3.368L17.952 33.029z"
              ></path>
            </svg>
          }
        />

        <LangChip
          label="Python"
          onClick={() => scrollTo(pythonRef)}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 48 48"
            >
              <path
                fill="#0277BD"
                d="M24.047,5c-1.555,0.005-2.633,0.142-3.936,0.367c-3.848,0.67-4.549,2.077-4.549,4.67V14h9v2H15.22h-4.35c-2.636,0-4.943,1.242-5.674,4.219c-0.826,3.417-0.863,5.557,0,9.125C5.851,32.005,7.294,34,9.931,34h3.632v-5.104c0-2.966,2.686-5.896,5.764-5.896h7.236c2.523,0,5-1.862,5-4.377v-8.586c0-2.439-1.759-4.263-4.218-4.672C27.406,5.359,25.589,4.994,24.047,5z M19.063,9c0.821,0,1.5,0.677,1.5,1.502c0,0.833-0.679,1.498-1.5,1.498c-0.837,0-1.5-0.664-1.5-1.498C17.563,9.68,18.226,9,19.063,9z"
              ></path>
              <path
                fill="#FFC107"
                d="M23.078,43c1.555-0.005,2.633-0.142,3.936-0.367c3.848-0.67,4.549-2.077,4.549-4.67V34h-9v-2h9.343h4.35c2.636,0,4.943-1.242,5.674-4.219c0.826-3.417,0.863-5.557,0-9.125C41.274,15.995,39.831,14,37.194,14h-3.632v5.104c0,2.966-2.686,5.896-5.764,5.896h-7.236c-2.523,0-5,1.862-5,4.377v8.586c0,2.439,1.759,4.263,4.218,4.672C19.719,42.641,21.536,43.006,23.078,43z M28.063,39c-0.821,0-1.5-0.677-1.5-1.502c0-0.833,0.679-1.498,1.5-1.498c0.837,0,1.5,0.664,1.5,1.498C29.563,38.32,28.899,39,28.063,39z"
              ></path>
            </svg>
          }
        />

        <LangChip
          label="Java"
          onClick={() => scrollTo(javaRef)}
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="20"
              height="20"
              viewBox="0 0 48 48"
            >
              <path
                fill="#F44336"
                d="M23.65,24.898c-0.998-1.609-1.722-2.943-2.725-5.455C19.229,15.2,31.24,11.366,26.37,3.999c2.111,5.089-7.577,8.235-8.477,12.473C17.07,20.37,23.645,24.898,23.65,24.898z"
              ></path>
              <path
                fill="#F44336"
                d="M23.878,17.27c-0.192,2.516,2.229,3.857,2.299,5.695c0.056,1.496-1.447,2.743-1.447,2.743s2.728-0.536,3.579-2.818c0.945-2.534-1.834-4.269-1.548-6.298c0.267-1.938,6.031-5.543,6.031-5.543S24.311,11.611,23.878,17.27z"
              ></path>
              <g>
                <path
                  fill="#1565C0"
                  d="M32.084 25.055c1.754-.394 3.233.723 3.233 2.01 0 2.901-4.021 5.643-4.021 5.643s6.225-.742 6.225-5.505C37.521 24.053 34.464 23.266 32.084 25.055zM29.129 27.395c0 0 1.941-1.383 2.458-1.902-4.763 1.011-15.638 1.147-15.638.269 0-.809 3.507-1.638 3.507-1.638s-7.773-.112-7.773 2.181C11.683 28.695 21.858 28.866 29.129 27.395z"
                ></path>
                <path
                  fill="#1565C0"
                  d="M27.935,29.571c-4.509,1.499-12.814,1.02-10.354-0.993c-1.198,0-2.974,0.963-2.974,1.889c0,1.857,8.982,3.291,15.63,0.572L27.935,29.571z"
                ></path>
                <path
                  fill="#1565C0"
                  d="M18.686,32.739c-1.636,0-2.695,1.054-2.695,1.822c0,2.391,9.76,2.632,13.627,0.205l-2.458-1.632C24.271,34.404,17.014,34.579,18.686,32.739z"
                ></path>
                <path
                  fill="#1565C0"
                  d="M36.281,36.632c0-0.936-1.055-1.377-1.433-1.588c2.228,5.373-22.317,4.956-22.317,1.784c0-0.721,1.807-1.427,3.477-1.093l-1.42-0.839C11.26,34.374,9,35.837,9,37.017C9,42.52,36.281,42.255,36.281,36.632z"
                ></path>
                <path
                  fill="#1565C0"
                  d="M39,38.604c-4.146,4.095-14.659,5.587-25.231,3.057C24.341,46.164,38.95,43.628,39,38.604z"
                ></path>
              </g>
            </svg>
          }
        />
      </div>
      <div className="flex flex-col gap-2 mt-4">
        <div ref={jsRef}>
          <label className="text-sm font-semibold">JavaScript</label>
          <ReactCodeMirror
            value={data.javascript}
            height="200px"
            theme={githubDark}
            readOnly={true}
            extensions={[
              javascript({ jsx: true }),
              EditorView.lineWrapping,
              customSolutionThem,
              noCursorTheme,
            ]}
            // onChange={(value) => setJsSolution(value)}
          />
        </div>
        <div ref={pythonRef}>
          <label className="text-sm font-semibold">Python</label>
          <ReactCodeMirror
            value={data.python}
            height="200px"
            theme={githubDark}
            readOnly={true}
            extensions={[
              python(),
              EditorView.lineWrapping,
              customSolutionThem,
              noCursorTheme,
            ]}
            // onChange={(value) => setJsSolution(value)}
          />
        </div>{" "}
        <div ref={javaRef}>
          <label className="text-sm font-semibold">Java</label>
          <ReactCodeMirror
            value={data.java}
            height="200px"
            theme={githubDark}
            readOnly={true}
            extensions={[
              java(),
              EditorView.lineWrapping,
              customSolutionThem,
              noCursorTheme,
            ]}
            // onChange={(value) => setJsSolution(value)}
          />
        </div>
      </div>
    </div>
  );
};

export default CodeSolution;
export type { solution };
