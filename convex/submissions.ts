import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    formType: v.string(),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    name: v.optional(v.string()),
    email: v.string(),
    phone: v.string(),
    country: v.optional(v.string()),
    city: v.optional(v.string()),
    formData: v.any(),
  },
  handler: async (ctx, args) => {
    const refNumber = `VVG-${Date.now()}`;
    const id = await ctx.db.insert("submissions", {
      ...args,
      refNumber,
      status: "pending",
      submittedAt: Date.now(),
    });
    return { id, refNumber };
  },
});

export const getByRef = query({
  args: { refNumber: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("submissions")
      .withIndex("by_refNumber", (q) => q.eq("refNumber", args.refNumber))
      .first();
  },
});

export const listByType = query({
  args: { formType: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("submissions")
      .withIndex("by_formType", (q) => q.eq("formType", args.formType))
      .order("desc")
      .collect();
  },
});

export const updateStatus = mutation({
  args: {
    id: v.id("submissions"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, { status: args.status });
  },
});
