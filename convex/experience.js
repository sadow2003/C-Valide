import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("experience").collect();
  },
});

export const add = mutation({
  args: {
    post: v.optional(v.string()),
    entreprise: v.string(),
    duree: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("experience", args);
  },
});
export const update = mutation({
  args: {
    id: v.id("experience"),
    post: v.optional(v.string()),
    entreprise: v.optional(v.string()),
    duree: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    await ctx.db.patch(id, rest);
  },
});

export const remove = mutation({
  args: { id: v.id("experience") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});