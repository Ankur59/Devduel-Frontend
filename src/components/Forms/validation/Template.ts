import * as Yup from "yup";

export const templateSchema = Yup.object({
  jsCode: Yup.string().required("JavaScript template is required"),

  pyCode: Yup.string().required("Python template is required"),

  javaCode: Yup.string().required("Java template is required"),
});
