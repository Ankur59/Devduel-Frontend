// validation/Solution.ts
import * as Yup from "yup";

export const solutionSchema = Yup.object({
  jsSolution: Yup.string().required("JavaScript solution is required"),
  pySolution: Yup.string().required("Python solution is required"),
  javaSolution: Yup.string().required("Java solution is required"),
});
