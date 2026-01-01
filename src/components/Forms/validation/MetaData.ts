import * as Yup from "yup";

export const metaDataSchema = Yup.object({
  functionName: Yup.string().required("Function name is required"),

  executionTime: Yup.number()
    .typeError("Execution time must be a number")
    .min(1, "Execution time must be greater than 0")
    .required("Execution time is required"),

  params: Yup.array()
    .of(
      Yup.object({
        name: Yup.string().required("Parameter name is required"),
        type: Yup.string().required("Parameter type is required"),
      })
    )
    .min(1, "At least one parameter is required"),
});
