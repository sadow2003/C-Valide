import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("certification").collect();
  },
});

export const add = mutation({
  args: {
    titre: v.string(),
    organisme: v.string(),
    date: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("certification", args);
  },
});
export const update = mutation({
  args: {
    id: v.id("certification"),
    titre: v.optional(v.string()),
    organisme: v.optional(v.string()),
    date: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    await ctx.db.patch(id, rest);
  },
});

export const remove = mutation({
  args: { id: v.id("certification") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
