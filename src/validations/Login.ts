
import { registrationSchema } from "./Register";

export const loginSchema = registrationSchema.pick(["email", "password"]);

// Yup.object({
//   email: Yup.string()
//     .trim()
//     .email("Invalid email")
//     .required("email is required")
//     .max(50, "Email should be under 50 characters"),
//   password: Yup.string()
//     .transform((value) => (value ? value.trim() : ""))
//     .required("Password is required"),
// });
