import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("project").collect();
  },
});

export const add = mutation({
  args: {
    titre: v.optional(v.string()),
    description: v.optional(v.string()),
    github: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("project", args);
  },
});
export const update = mutation({
  args: {
    id: v.id("project"),
    titre: v.optional(v.string()),
    description: v.optional(v.string()),
    github: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    await ctx.db.patch(id, rest);
  },
});

export const remove = mutation({
  args: { id: v.id("project") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
