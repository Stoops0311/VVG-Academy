import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const initiatePayment = mutation({
  args: {
    submissionId: v.id("submissions"),
    investmentTier: v.optional(v.string()),
    amount: v.number(),
    currency: v.string(),
    paymentMethod: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const transactionRef = `PAY-${Date.now()}`;
    const id = await ctx.db.insert("payments", {
      ...args,
      status: "pending",
      transactionRef,
    });
    return { id, transactionRef };
  },
});

export const completePayment = mutation({
  args: {
    id: v.id("payments"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: "completed" });
  },
});

export const getBySubmission = query({
  args: { submissionId: v.id("submissions") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("payments")
      .withIndex("by_submission", (q) =>
        q.eq("submissionId", args.submissionId)
      )
      .first();
  },
});
