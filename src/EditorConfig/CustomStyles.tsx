import { EditorView } from "@codemirror/view";

const customEditorTheme = EditorView.theme({
  "&": {
    backgroundColor: "#262626 !important",
  },
  ".cm-gutters": {
    backgroundColor: "#262626 !important",
  },
  ".cm-content": {
    caretColor: "#89b4fa", // cursor color
    fontSize: "17 px", // 👈 add your desired font size here
    fontFamily: "Fira Code, monospace", // optional, for code fonts
  },
});

export default customEditorTheme;
