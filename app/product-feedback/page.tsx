"use client";

import { z } from "zod";
import AutoForm from "@/components/AutoForm";

const productFeedbackSchema = z.object({
  productName: z.string().min(2, "Product name is required"),
  customerName: z.string().min(2, "Your name is required"),
  email: z.string().email("Invalid email address"),
  rating: z.enum(["1", "2", "3", "4", "5"]),
  category: z.enum([
    "bug",
    "feature_request",
    "improvement",
    "praise",
    "other",
  ]),
  feedback: z.string().min(20, "Feedback must be at least 20 characters"),
  wouldRecommend: z.enum(["yes", "no", "maybe"]),
  contactMe: z.enum(["yes", "no"]),
});

type ProductFeedbackForm = z.infer<typeof productFeedbackSchema>;

export default function ProductFeedbackPage() {
  const handleSubmit = (data: ProductFeedbackForm) => {
    console.log("Product feedback submitted:", data);
    // Handle feedback submission here
  };

  return (
    <div className="container mx-auto flex justify-center py-10">
      <AutoForm<ProductFeedbackForm>
        schema={productFeedbackSchema}
        defaultValues={{
          productName: "",
          customerName: "",
          email: "",
          rating: "5",
          category: "praise",
          feedback: "",
          wouldRecommend: "yes",
          contactMe: "no",
        }}
        fieldsConfig={{
          productName: {
            type: "text",
            label: "Product Name",
            placeholder: "Which product are you reviewing?",
          },
          customerName: {
            type: "text",
            label: "Your Name",
            placeholder: "John Doe",
          },
          email: {
            type: "email",
            label: "Email Address",
            placeholder: "john@example.com",
          },
          rating: {
            type: "select",
            label: "Overall Rating",
            options: [
              { label: "⭐ 1 - Poor", value: "1" },
              { label: "⭐⭐ 2 - Fair", value: "2" },
              { label: "⭐⭐⭐ 3 - Good", value: "3" },
              { label: "⭐⭐⭐⭐ 4 - Very Good", value: "4" },
              { label: "⭐⭐⭐⭐⭐ 5 - Excellent", value: "5" },
            ],
          },
          category: {
            type: "select",
            label: "Feedback Category",
            options: [
              { label: "🐛 Bug Report", value: "bug" },
              { label: "✨ Feature Request", value: "feature_request" },
              { label: "🔧 Improvement Suggestion", value: "improvement" },
              { label: "🎉 Praise", value: "praise" },
              { label: "📝 Other", value: "other" },
            ],
          },
          feedback: {
            type: "textarea",
            label: "Your Feedback",
            placeholder: "Share your detailed feedback here...",
          },
          wouldRecommend: {
            type: "select",
            label: "Would you recommend this product?",
            options: [
              { label: "👍 Yes, definitely", value: "yes" },
              { label: "👎 No", value: "no" },
              { label: "🤔 Maybe", value: "maybe" },
            ],
          },
          contactMe: {
            type: "select",
            label: "Can we contact you about this feedback?",
            options: [
              { label: "Yes, please do", value: "yes" },
              { label: "No, thank you", value: "no" },
            ],
          },
        }}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
