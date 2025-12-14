"use client";

import { z } from "zod";
import AutoForm from "@/components/AutoForm";

const userRegistrationSchema = z
  .object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    role: z.enum(["user", "admin", "moderator"]),
    bio: z
      .string()
      .min(10, "Bio must be at least 10 characters")
      .optional()
      .or(z.literal("")),
    age: z.string().refine((val) => !isNaN(Number(val)) && Number(val) >= 18, {
      message: "Must be 18 or older",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type UserRegistrationForm = z.infer<typeof userRegistrationSchema>;

export default function UserRegistrationPage() {
  const handleSubmit = (data: UserRegistrationForm) => {
    console.log("User registration submitted:", data);
    // Handle registration logic here
  };

  return (
    <div className="container mx-auto flex justify-center py-10">
      <AutoForm<UserRegistrationForm>
        schema={userRegistrationSchema}
        defaultValues={{
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
          role: "user",
          bio: "",
          age: "",
        }}
        fieldsConfig={{
          username: {
            type: "text",
            label: "Username",
            placeholder: "Choose a unique username",
          },
          email: {
            type: "email",
            label: "Email Address",
            placeholder: "you@example.com",
          },
          password: {
            type: "password",
            label: "Password",
            placeholder: "Enter a strong password",
          },
          confirmPassword: {
            type: "password",
            label: "Confirm Password",
            placeholder: "Re-enter your password",
          },
          role: {
            type: "select",
            label: "Account Role",
            options: [
              { label: "User", value: "user" },
              { label: "Admin", value: "admin" },
              { label: "Moderator", value: "moderator" },
            ],
          },
          bio: {
            type: "textarea",
            label: "Bio (Optional)",
            placeholder: "Tell us about yourself...",
          },
          age: {
            type: "number",
            label: "Age",
            placeholder: "18",
          },
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
