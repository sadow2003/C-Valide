import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("competence").collect();
  },
});

export const add = mutation({
  args: {
    nom: v.string(),
    niveau: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("competence", args);
  },
});
export const update = mutation({
  args: {
    id: v.id("competence"),
    nom: v.optional(v.string()),
    niveau: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    await ctx.db.patch(id, rest);
  },
});

export const remove = mutation({
  args: { id: v.id("competence") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
