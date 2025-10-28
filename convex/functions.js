import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Formation
export const addFormation = mutation({
  args: { diplome: v.string(), etablissement: v.string(), annee: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.insert("formations", args);
  },
});

export const getFormations = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("formations").collect();
  },
});

// Expérience
export const addExperience = mutation({
  args: { poste: v.string(), entreprise: v.string(), duree: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.insert("experiences", args);
  },
});

export const getExperiences = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("experiences").collect();
  },
});

// Projet
export const addProjet = mutation({
  args: { titre: v.string(), description: v.string(), lienGithub: v.string(), fileUrl: v.optional(v.string()) },
  handler: async (ctx, args) => {
    await ctx.db.insert("projets", args);
  },
});

export const getProjets = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("projets").collect();
  },
});

// Compétence
export const addCompetence = mutation({
  args: { nom: v.string(), niveau: v.string() },
  handler: async (ctx, args) => {
    await ctx.db.insert("competences", args);
  },
});

export const getCompetences = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("competences").collect();
  },
});

// Certification
export const addCertification = mutation({
  args: { titre: v.string(), organisme: v.string(), date: v.string(), fileUrl: v.optional(v.string()) },
  handler: async (ctx, args) => {
    await ctx.db.insert("certifications", args);
  },
});

export const getCertifications = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("certifications").collect();
  },
});
