import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    return await ctx.db.query("formations").collect();
  },
});

export const add = mutation({
  args: {
    diplome: v.string(),
    etablissement: v.string(),
    annee: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("formations", args);
  },
});
export const update = mutation({
  args: {
    id: v.id("formations"),
    diplome: v.optional(v.string()),
    etablissement: v.optional(v.string()),
    annee: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    await ctx.db.patch(id, rest);
  },
});

export const remove = mutation({
  args: { id: v.id("formations") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
