import { EditorView } from "@codemirror/view";

const customEditorTheme = EditorView.theme({
  "&": {
    backgroundColor: "#262626 !important",
    border: "1px solid #676666",
    borderRadius: "20px",
    padding: "10px",
  },
  ".cm-gutters": {
    backgroundColor: "#262626 !important",
    borderRadius: "20px",
  },
  ".cm-content": {
    caretColor: "#89b4fa", // cursor color
    fontSize: "19px", // 👈 add your desired font size here

    fontFamily: "Fira Code, monospace", // optional, for code fonts
  },
});

export default customEditorTheme;
