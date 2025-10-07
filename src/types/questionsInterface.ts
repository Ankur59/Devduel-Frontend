interface questionsdata {
  _id: string;
  questionId: string;
  title: string;
  titleSlug: string;
  difficulty: string;
  acRate: number;
  isSolved?: boolean;
}
export type { questionsdata };
