import { EditorView } from "@codemirror/view";

const customEditorTheme = EditorView.theme({
  "&": {
    backgroundColor: " #262626 !important",
  },
  ".cm-gutters": {
    backgroundColor: "#262626   !important",
  },
  ".cm-content": {
    caretColor: "#89b4fa", // cursor color
  },
});

export default customEditorTheme;
