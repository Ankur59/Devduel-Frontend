import * as Yup from "yup";

export const privateTestCaseSchema = Yup.object({
  privateTestCase: Yup.array()
    .of(
      Yup.object({
        id: Yup.number().required(),

        params: Yup.array()
          .of(
            Yup.object({
              id: Yup.number().required(),
              type: Yup.string().required(),
              value: Yup.string().required(),

              param: Yup.string().trim().required("Parameter name is required"),
            })
          )
          .required(),
        output: Yup.string().trim().required("Output is required"),
      })
    )
    .required(),
});
