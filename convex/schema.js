import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        name: v.optional(v.string()),
        email: v.string(),
        picture: v.string(),
        subscriptionId: v.optional(v.string()),
    }),

    designs: defineTable({
        name: v.string(),
        width: v.number(),
        height: v.number(),
        jsonTemplate: v.optional(v.any()),
        imagePreview: v.optional(v.string()),
        uid: v.optional(v.id("users")),
    }),

    templates: defineTable({
        name: v.string(),
        imagePreview: v.string(),
        jsonData: v.any(),
        active: v.boolean(),
        width: v.optional(v.number()),
        height: v.optional(v.number()),

    }),
    formations: defineTable({
        diplome: v.string(),
        etablissement: v.string(),
        annee: v.string(),
    }),
  experience: defineTable({
    post: v.string(),
    entreprise: v.string(),
    duree: v.string(),
  }),
  project: defineTable({ // Change table name to match your query
  titre: v.string(),
  description: v.string(),
  github: v.string(), // Change field name to match your form
}),
  competences: defineTable({
    nom: v.string(),
    niveau: v.string(),
  }),
  certifications: defineTable({
    titre: v.string(),
    organisme: v.string(),
    date: v.string(),
  }),
  userDetails: defineTable({
    name: v.string(),
    title: v.string(),   
    linkedin: v.string(),
    dob: v.string(),
    phone: v.string(),
    email: v.string(),
    address: v.string(),
  }),
})
