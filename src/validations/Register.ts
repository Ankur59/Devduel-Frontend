import * as Yup from "yup";

export const registrationSchema = Yup.object({
  firstName: Yup.string()
    .trim()
    .required("First name is required")
    .max(30, "Cannot exceed 50 letters"),

  lastName: Yup.string()
    .trim()
    .required("Last name is required")
    .max(50, "Cannot exceed 50 letters"),

  userName: Yup.string()
    .trim()
    .required("username is required")
    .max(50, "Cannot exceed 50 letters"),
  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .required("Email is required")
    .max(50, "Email should be under 50 characters"),

  password: Yup.string()
    .trim()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password cannot exceed 100 characters"),
});
