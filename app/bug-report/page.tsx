"use client";

import AutoForm from "@/components/AutoForm";
import { z } from "zod";

const bugReportSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  email: z.string().email("Invalid email address"),
  severity: z.enum(["low", "medium", "high", "critical"]),
  description: z.string().min(20, "Description must be at least 20 characters"),
  url: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type BugReportForm = z.infer<typeof bugReportSchema>;

export default function BugReportPage() {
  const handleSubmit = (data: BugReportForm) => {
    console.log("Form submitted:", data);
    // Handle your form submission here
  };

  return (
    <div className="container mx-auto flex justify-center py-10">
      <AutoForm<BugReportForm>
        schema={bugReportSchema}
        defaultValues={{
          title: "",
          email: "",
          severity: "medium",
          description: "",
          url: "",
        }}
        fieldsConfig={{
          title: {
            type: "text",
            label: "Bug Title",
            placeholder: "Enter a descriptive title",
          },
          email: {
            type: "email",
            label: "Your Email",
            placeholder: "your.email@example.com",
          },
          severity: {
            type: "select",
            label: "Severity Level",
            options: [
              { label: "Low", value: "low" },
              { label: "Medium", value: "medium" },
              { label: "High", value: "high" },
              { label: "Critical", value: "critical" },
            ],
          },
          description: {
            type: "textarea",
            label: "Bug Description",
            placeholder: "Describe the bug in detail...",
          },
          url: {
            type: "text",
            label: "URL (Optional)",
            placeholder: "https://example.com/page",
          },
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
