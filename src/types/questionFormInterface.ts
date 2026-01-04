import type React from "react";

interface publicParams {
  id: number;
  param: string;
  type: string;
  value: string;
}
interface privateParams {
  id: number;
  param: string;
  type: string;
  value: string;
}

interface publicTestCase {
  id: number;
  params: publicParams[];
  output: string;
}

interface privateTestCase {
  id: number;
  params: privateParams[];
  output: string;
}

interface codeTemplate {
  id: "python" | "java" | "javascript";
  label: string;
  _id?: string;
  // extension: LanguageSupport;
  judge0Id: number;
  boilerPlate: string;
}
interface Solutions {
  javascript: string;
  python: string;
  java: string;
}
interface params {
  name: string;
  type: string;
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
  params: params[];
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
  params,
};
