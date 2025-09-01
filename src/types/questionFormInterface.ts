import type React from "react";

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

interface finalData {
  title: string;
  description: string;
  difficulty: string;
  publicTestCase: publicTestCase[];
  privateTestCase: privateTestCase[];
  topics: string[];
  companyTags: string[];
}

interface commonProps {
  setData: React.Dispatch<React.SetStateAction<finalData>>;
  setter: React.Dispatch<React.SetStateAction<string>>;
}

export type { finalData, publicTestCase, privateTestCase, commonProps };
