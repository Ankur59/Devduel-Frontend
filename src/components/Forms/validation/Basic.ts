import * as Yup from "yup";

export const BasicInfoSchema = Yup.object({
  title: Yup.string()
    .trim()
    .required("Title is required")
    .max(150, "Title cannot exceed 30 characters"),

  description: Yup.string().test(
    "not-empty",
    "Description is required",
    (value) => !!value && value.replace(/<(.|\n)*?>/g, "").trim().length > 0
  ),

  difficulty: Yup.string()
    .required("Difficulty is required")
    .oneOf(["Easy", "Medium", "Hard"]),
});
