import type { Extension } from "@uiw/react-codemirror";

interface languageProps {
  id: string;
  label: string;
  // extension: Extension;
  judge0Id: number;
  boilerPlate: string;
}

interface statsProps {
  words: number;
  lines: number;
}

export type { languageProps, statsProps };
