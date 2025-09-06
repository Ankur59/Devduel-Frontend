import type React from "react";
import type { LanguageSupport } from "@codemirror/language";

interface publicTestCase {
  id: number;
  input: string;
  output: string;
}

interface privateTestCase {
  id: number;
  input: string;
  output: string;
}

interface codeTemplate {
  id: "python" | "java" | "javascript";
  label: string;
  // extension: LanguageSupport;
  judge0Id: number;
  boilerPlate: string;
}
interface Solutions {
  javascript: string;
  python: string;
  java: string;
}

interface finalData {
  title: string;
  description: string;
  difficulty: string;
  Templates: codeTemplate[];
  publicTestCase: publicTestCase[];
  privateTestCase: privateTestCase[];
  topics: string[];
  companyTags: string[];
  functionName: string;
  solutions: Solutions;
  params: string[];
  executionTime: number;
}

interface commonProps {
  setData: React.Dispatch<React.SetStateAction<finalData>>;
  setter: React.Dispatch<React.SetStateAction<string>>;
}

export type {
  finalData,
  publicTestCase,
  privateTestCase,
  commonProps,
  codeTemplate,
};
