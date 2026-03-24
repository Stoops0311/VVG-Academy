import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  submissions: defineTable({
    formType: v.string(),
    refNumber: v.string(),
    status: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    name: v.optional(v.string()),
    email: v.string(),
    phone: v.string(),
    country: v.optional(v.string()),
    city: v.optional(v.string()),
    formData: v.any(),
    submittedAt: v.number(),
  })
    .index("by_formType", ["formType"])
    .index("by_status", ["status"])
    .index("by_refNumber", ["refNumber"])
    .index("by_email", ["email"]),

  payments: defineTable({
    submissionId: v.id("submissions"),
    investmentTier: v.optional(v.string()),
    amount: v.number(),
    currency: v.string(),
    status: v.string(),
    paymentMethod: v.optional(v.string()),
    transactionRef: v.string(),
  })
    .index("by_submission", ["submissionId"])
    .index("by_status", ["status"]),
});
